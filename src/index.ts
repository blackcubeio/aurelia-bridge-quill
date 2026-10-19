import { IContainer, IRegistry } from 'aurelia';
import { BleetQuilljsCustomAttribute } from './attributes/quilljs';

export {
    BleetQuilljsCustomAttribute
};

export const QuillConfiguration = {
    register(container: IContainer) {
        return container.register(BleetQuilljsCustomAttribute as unknown as IRegistry);
    }
};
