// ============================================================================================= //
//                                            ERRORS                                             //
// ============================================================================================= //

import { compileString } from 'sass';

const compile = (scss) => compileString(`@use "index" as selector;\n${scss}`, {
    loadPaths: [
        process.cwd(),
        'node_modules'
    ]
});

describe('errors', () => {
    describe('create()', () => {
        it('Should throw when a pseudo-class and a pseudo-element are both set.', () => {
            expect(() => compile('@include selector.create("foo", $pseudo-class: "hover", $pseudo-element: "before") { color: darkcyan; }'))
                .toThrow('You cannot set both a pseudo-class and a pseudo-element.');
        });
    });
});
