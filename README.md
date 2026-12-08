# svelte-textfield

Accessible TextField component made with Svelte 5.

## Features

- Accessibility support with aria-labelledby and aria-describedby
- Focus management
- Supports <label for="..."> association using an id
- Hidden field value binding by id or by placing the field inside the component
- Custom CSS classes
- Maximum length support
- Flexible width:
  - fit-content
  - Percentage values, such as 100%
  - Numeric values

## Installation

bash
npm install

## Usage

### Basic Example

```html
<label for="id01" id="lb01">This is label one</label>

<textfield
    data-aria-activedescendant="opt"
    data-aria-autocomplete="inline"
    data-aria-controls="panel"
    data-aria-describedby="de01"
    data-aria-expanded="false"
    data-aria-haspopup="menu"
    data-aria-label="This is label"
    data-aria-labelledby="lb01"
    data-cssclass="line"
    data-id="id01"
    data-max-length="10"
    data-placeholder=""
    data-type="line"
    data-width="fit-content"
>
    <input type="hidden" value="">
</textfield>

<span id="de01">Please input label one</span>
```

### Configuration

The `<textfield>` element can be configured using `data-*` attributes:

- `data-aria-labelledby` - Associates the field with a labelling element.
- `data-aria-describedby` - Associates the field with descriptive text.
- `data-id` - Sets the text field ID and allows association with `<label for="...">`.
- `data-type` - Defines the text field type, such as `line`.
- `data-cssclass` - Adds a custom CSS class.
- `data-max-length` - Sets the maximum input length.
- `data-placeholder` - Sets the placeholder text.
- `data-width` - Sets the field width, such as `fit-content`, a percentage, or a numeric value.

A hidden `<input>` can be placed inside the component to store and bind the field value.
