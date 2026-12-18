import 'quill/dist/quill.snow.css';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import { mount, settle, type IMounted } from './bench';

/**
 * `blak-quilljs`, IN A BROWSER — the markup of the contract (README) with the snow theme of the application, the real
 * Quill, the real keyboard: the editor made on attach with the value of the field, each change written back to the
 * field that the form posts.
 */

let mounted: IMounted | null = null;

afterEach(() => {
    let stopped = Promise.resolve();
    if (mounted !== null) {
        stopped = mounted.stop();
        mounted = null;
    }
    return stopped;
});

/** The field rendered by PHP (Elastic, format wysiwyg), the HTML of the value escaped in its attribute. */
function field(value: string = '&lt;p&gt;Current HTML&lt;/p&gt;', attribute: string = 'blak-quilljs'): string {
    return '<div ' + attribute + ' data-test="field">'
        + '<input type="hidden" name="Page[body]" value="' + value + '" data-quilljs="value" data-test="value">'
        + '<div data-quilljs="editor" data-test="editor"></div>'
        + '</div>';
}

/** The HTML the editor shows. */
function editorHtmlOf(page: IMounted): string {
    return page.query('.ql-editor').innerHTML;
}

/**
 * A link made as the user makes it: the paragraph selected (a triple click: the keys that select a line are not the same
 * on every system), the link button of the toolbar, the URL typed, Enter.
 */
function linkParagraph(page: IMounted, paragraph: Element, url: string): Promise<void> {
    return userEvent.tripleClick(paragraph).then(() => {
        return userEvent.click(page.query('.ql-link'));
    }).then(() => {
        return userEvent.fill(page.query('.ql-tooltip input[type=text]'), url);
    }).then(() => {
        return userEvent.keyboard('{Enter}');
    });
}

describe('blak-quilljs', () => {
    it('makes the editor on [data-quilljs=editor], with the value of [data-quilljs=value] and the default toolbar', () => {
        return mount(field()).then((page) => {
            mounted = page;

            expect(editorHtmlOf(page)).toBe('<p>Current HTML</p>');
            expect(page.host.querySelectorAll('.ql-toolbar').length).toBe(1);
            ['.ql-bold', '.ql-italic', '.ql-underline', '.ql-list', '.ql-link'].forEach((button) => {
                expect(page.host.querySelector('.ql-toolbar ' + button) !== null).toBe(true);
            });
        });
    });

    it('without both targets, nothing happens', () => {
        const markup = '<div blak-quilljs><div data-quilljs="editor" data-test="editor"><p>As it is</p></div></div>';

        return mount(markup).then((page) => {
            mounted = page;

            expect(page.host.querySelector('.ql-editor')).toBe(null);
            expect(page.query('[data-test=editor]').innerHTML).toBe('<p>As it is</p>');
        });
    });

    it('typing writes the HTML of the editor to the field, which dispatches a change that bubbles', () => {
        return mount(field()).then((page) => {
            mounted = page;
            const value = page.query<HTMLInputElement>('[data-test=value]');
            let changes = 0;
            page.query('[data-test=field]').addEventListener('change', () => {
                changes = changes + 1;
            });

            return userEvent.click(page.query('.ql-editor')).then(() => {
                return userEvent.keyboard('{End} typed');
            }).then(() => {
                return vi.waitFor(() => {
                    expect(value.value).toBe('<p>Current HTML typed</p>');
                });
            }).then(() => {
                expect(value.value).toBe(editorHtmlOf(page));
                expect(changes).toBeGreaterThan(0);
            });
        });
    });

    it('the options bound to the attribute make the toolbar', () => {
        const options = '{&quot;modules&quot;:{&quot;toolbar&quot;:[[&quot;bold&quot;,&quot;italic&quot;]]},&quot;formats&quot;:[&quot;bold&quot;,&quot;italic&quot;]}';

        return mount(field(undefined, 'blak-quilljs.bind="' + options + '"')).then((page) => {
            mounted = page;

            expect(page.host.querySelector('.ql-toolbar .ql-bold') !== null).toBe(true);
            expect(page.host.querySelector('.ql-toolbar .ql-italic') !== null).toBe(true);
            expect(page.host.querySelector('.ql-toolbar .ql-underline')).toBe(null);
            expect(page.host.querySelector('.ql-toolbar .ql-link')).toBe(null);
        });
    });

    it('a link to another site keeps its target; a link of the site loses it', () => {
        return mount(field('&lt;p&gt;Blackcube&lt;/p&gt;&lt;p&gt;Docs&lt;/p&gt;')).then((page) => {
            mounted = page;
            const value = page.query<HTMLInputElement>('[data-test=value]');

            const paragraphs = page.host.querySelectorAll('.ql-editor p');

            return linkParagraph(page, paragraphs[1], '/docs').then(() => {
                return vi.waitFor(() => {
                    expect(page.host.querySelector('.ql-editor a[href="/docs"]') !== null).toBe(true);
                });
            }).then(() => {
                return linkParagraph(page, paragraphs[0], 'https://blackcube.io');
            }).then(() => {
                return vi.waitFor(() => {
                    expect(page.host.querySelector('.ql-editor a[href="https://blackcube.io"]') !== null).toBe(true);
                });
            }).then(() => {
                expect(page.query('.ql-editor a[href="/docs"]').hasAttribute('target')).toBe(false);
                expect(page.query('.ql-editor a[href="https://blackcube.io"]').getAttribute('target')).toBe('_blank');
                expect(value.value).toBe(editorHtmlOf(page));
            });
        });
    });

    it('once detached, a change of the editor is not written to the field', () => {
        return mount(field()).then((page) => {
            const value = page.query<HTMLInputElement>('[data-test=value]');
            const editor = page.query('.ql-editor');

            return page.stop().then(() => {
                editor.insertAdjacentHTML('beforeend', '<p>after</p>');
                return settle();
            }).then(() => {
                expect(value.value).toBe('<p>Current HTML</p>');
            });
        });
    });
});
