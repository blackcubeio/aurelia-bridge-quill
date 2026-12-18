import { IContainer, IRegistry } from 'aurelia';
import { BlakQuilljsCustomAttribute } from './attributes/quilljs';

export {
    BlakQuilljsCustomAttribute
};

export const QuillConfiguration = {
    register(container: IContainer) {
        return container.register(BlakQuilljsCustomAttribute as unknown as IRegistry);
    }
};
