# @unsass/selector

[![npm version](https://img.shields.io/npm/v/@unsass/selector?style=flat-square)](https://www.npmjs.com/package/@unsass/selector)
[![npm downloads](https://img.shields.io/npm/dm/@unsass/selector?style=flat-square)](https://www.npmjs.com/package/@unsass/selector)
[![License](https://img.shields.io/npm/l/@unsass/selector?style=flat-square)](https://github.com/unsass/selector/blob/main/LICENSE.md)
[![Docs](https://img.shields.io/badge/docs-unsass.dev-blue?style=flat-square)](https://unsass.dev/selector/getting-started)

[![@unsass/selector](https://raw.githubusercontent.com/unsass/selector/main/.github/banner.svg)](https://unsass.dev/selector/getting-started)

A Sass toolkit for generating CSS class selectors: prefixed or suffixed scopes, pseudo-classes and
pseudo-elements, all from a single expressive mixin.

## Installation

```shell
npm install @unsass/selector
```

Requires Dart Sass `>= 1.95.0`.

## Usage

```scss
@use "@unsass/selector";

@include selector.create("foo", "md") {
    color: darkcyan;
}
```

```css
.md\:foo {
    color: darkcyan;
}
```

## API

### Mixins

| Mixin | Description |
|---|---|
| [`create($selector, $scope, $separator, $suffix, $pseudo-class, $pseudo-element, $root)`](https://unsass.dev/selector/mixins#create-selector-scope-separator-suffix-pseudo-class-pseudo-element-root) | Generates a class selector around its content. |
| [`media($query)`](https://unsass.dev/selector/mixins#media-query) | Wraps content in a `@media` query. |

### Functions

| Function | Description |
|---|---|
| [`pseudo-class($selector, $pseudo-class)`](https://unsass.dev/selector/functions#pseudo-class-selector-pseudo-class) | Appends a pseudo-class. |
| [`pseudo-element($selector, $pseudo-element)`](https://unsass.dev/selector/functions#pseudo-element-selector-pseudo-element) | Appends a pseudo-element. |
| [`is($selector, $args...)`](https://unsass.dev/selector/functions#is-selector-args) | Appends `:is()`. |
| [`where($selector, $args...)`](https://unsass.dev/selector/functions#where-selector-args) | Appends `:where()`. |
| [`has($selector, $args...)`](https://unsass.dev/selector/functions#has-selector-args) | Appends `:has()`. |
| [`exclude($selector, $args...)`](https://unsass.dev/selector/functions#exclude-selector-args) | Appends `:not()`. |
| [`to-class($name)`](https://unsass.dev/selector/functions#to-class-name) | Class selector from a name. |
| [`to-id($name)`](https://unsass.dev/selector/functions#to-id-name) | Id selector from a name. |

## Documentation

Full reference, examples and best practices on **[unsass.dev](https://unsass.dev/selector/getting-started)**.

## License

[MIT](https://github.com/unsass/selector/blob/main/LICENSE.md)
