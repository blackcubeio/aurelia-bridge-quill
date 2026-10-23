import { bindable, customAttribute, ILogger, INode, resolve } from "aurelia";
import Quill, { QuillOptions } from "quill";
import type LinkFormat from "quill/formats/link";

const Link = Quill.import('formats/link') as typeof LinkFormat;
class BlackcubeLink extends Link {
    static create(value: string): HTMLElement {
        const node = super.create(value);
        const url = this.sanitize(value);
        node.setAttribute('href', url);
        const external = url.startsWith("https://") || url.startsWith("http://") || url.startsWith("://");
        if (external === false) {
            node.removeAttribute('target');
        }
        return node;
    }
}
Quill.register(BlackcubeLink, true);

/**
 * Quill editor on the markup rendered by the PHP Elastic field (blackcube/bleet): [data-quilljs=value] is the
 * hidden input holding the HTML posted with the form, [data-quilljs=editor] the element that becomes the editor.
 * Each change of the text is written to the hidden input, which dispatches a bubbling change event.
 */
@customAttribute({ name: 'bleet-quilljs', defaultProperty: 'options' })
export class BleetQuilljsCustomAttribute {
    private hiddenField: HTMLInputElement | null = null;
    private editorElement: HTMLElement | null = null;
    private quill?: Quill;

    @bindable() public options: QuillOptions = {
        theme: 'snow',
        modules: {
            toolbar:[
                ['bold', 'italic', 'underline'],
                [{ 'list': 'bullet' }],
                ['link']
            ]
        },
        formats: ['bold', 'italic', 'link', 'underline', 'list']
    };

    public constructor(
        private readonly logger: ILogger = resolve(ILogger).scopeTo('bleet-quilljs'),
        private readonly element: HTMLElement = resolve(INode) as HTMLElement,
    ) {
    }

    public attached(): void {
        this.logger.debug('Attached');
        this.hiddenField = this.element.querySelector('[data-quilljs=value]');
        this.editorElement = this.element.querySelector('[data-quilljs=editor]');
        if (this.hiddenField !== null && this.editorElement !== null) {
            this.editorElement.innerHTML = this.hiddenField.value;
            this.options.theme = 'snow';
            this.quill = new Quill(this.editorElement, this.options);
            this.quill.on('text-change', this.onTextChange);
        }
    }

    private onTextChange = () => {
        if (this.hiddenField !== null) {
            this.hiddenField.value = this.editorElement?.querySelector('.ql-editor')?.innerHTML ?? '';
            this.hiddenField.dispatchEvent(new Event('change', { bubbles: true }));
            this.logger.trace(this.hiddenField.value);
        }
    };

    public detaching(): void {
        this.quill?.off('text-change', this.onTextChange);
        this.logger.debug('Detaching');
    }
}
