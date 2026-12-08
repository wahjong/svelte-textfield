<script lang="ts">
import ContentEdit from './ContentEdit.svelte';
import type { AriaAutocomplete, AriaExpanded, AriaHaspopup } from './ContentEdit.svelte';

type Props = {
    dataset?: DOMStringMap;
    cssclass?: string;
    id?: string;
    length?: string;
    onChange?: (html: string) => void;
    placeholder?: string;
    target?: HTMLElement;
    textContent?: string;
    type: 'lines' | 'line';
    width?: string;
}

let {
    dataset = {},
    cssclass,
    id,
    length,
    onChange,
    placeholder,
    target,
    textContent = $bindable(),
    type = 'line',
    width,
}: Props = $props();

let cedit = $state<ContentEdit>();

let ariaActivedescendant = $derived(dataset['ariaActivedescendant']);
let ariaAutocomplete: AriaAutocomplete | undefined
    = $derived.by(() => {
        const value = dataset['ariaAutocomplete'];

        if (
            value === 'none'
            || value === 'inline'
            || value === 'list'
            || value === 'both'
        ) {
            return value;
        }
        return undefined;
    });

let ariaControls = $derived(dataset['ariaControls']);
let ariaDescribedby = $derived(dataset['ariaDescribedby']);
let ariaExpanded: AriaExpanded | undefined
     = $derived(dataset['ariaExpanded']
        ? dataset['ariaExpanded'] === 'true'
        : undefined);

let ariaHaspopup: AriaHaspopup | undefined
     = $derived.by(() => {
        const value = dataset['ariaHaspopup'];

        if (value === 'true') return true;
        if (value === 'false') return false;

        if (
            value === 'dialog'
            || value === 'menu'
            || value === 'grid'
            || value === 'listbox'
            || value === 'tree'
        ) {
            return value;
        }

        return undefined;
    });

let ariaLabel = $derived(dataset['ariaLabel']);
let ariaLabelledby = $derived(dataset['ariaLabelledby']);
let ariaMultiLine = $derived(type === 'lines' ? true : false);

let focused = $state(false);

const observer = new MutationObserver(function(mutations) {
    mutations.forEach(function(mutation) {
        if (mutation.type === 'attributes') {
            dataset = dataset;
        }
    });
});

const initTarget = () => target as Node;

const itarget = initTarget();

if (itarget) {

    observer.observe(itarget, {
        attributes: true,
        attributeOldValue : true,
        attributeFilter: ['data-aria-describedby','data-aria-labelledby']
    });

}

function lineReplacer(text: string) {
    console.log('%clineReplacer', 'background-color:green', text, text === '\n');
    return text === '\n' ? '' : text.replace(/\r\n/g, '\n');
}

function blurHandler(content: string, event: FocusEvent) {
    console.log('%cTextField.blurHandler', 'background-color:green', content, event);
}

function editHandler(content: string, event: KeyboardEvent) {
    console.log('%cTextField.editHandler', 'background-color:green', content, event);

    textContent = content;

    if ( typeof onChange === 'function' ) {
        onChange(lineReplacer(textContent));
    }
}

function enterHandler(content: string, event: KeyboardEvent) {
    console.log('%cTextField.enterHandler', 'background-color:green', content, event);
}

function focusHandler(content: string, event: FocusEvent) {
    console.log('%cTextField.focusHandler', 'background-color:green', content, event);
}

export const componentName = 'TextField';

export function getText() {
    console.log('%cTextField.getText', 'background-color:green');
    return textContent;
}

export function setText(content: string) {
    console.log('%cTextField.setText', 'background-color:green', content);
    textContent = content;
}
export function focus() {
    console.log('%cTextField.focus', 'background-color:green');
    if (cedit)
        cedit.focus();
}

</script>

<!-- TextField.svelte -->
<!-- ariaActivedescendant: {ariaActivedescendant} {typeof ariaActivedescendant},<br/> -->
<!-- ariaAutocomplete: {ariaAutocomplete} {typeof ariaAutocomplete},<br/> -->
<!-- ariaControls: {ariaControls} {typeof ariaControls},<br/> -->
<!-- ariaDescribedby: {ariaDescribedby} {typeof ariaDescribedby},<br/> -->
<!-- ariaExpanded: {ariaExpanded} {typeof ariaExpanded},<br/> -->
<!-- ariaHaspopup: {ariaHaspopup} {typeof ariaHaspopup},<br/> -->
<!-- ariaLabel: {ariaLabel} {typeof ariaLabel},<br/> -->
<!-- ariaLabelledby: {ariaLabelledby} {typeof ariaLabelledby},<br/> -->
<!-- ariaMultiLine: {ariaMultiLine} {typeof ariaMultiLine},<br/> -->
<!-- cedit: {cedit}, -->
<!-- cssclass: {cssclass}, -->
<!-- dataset: {JSON.stringify(dataset)}, -->
<!-- focused: {focused}, -->
<!-- id: {id}, -->
<!-- length: {length}, -->
<!-- onChange: {onChange}, -->
<!-- placeholder: {placeholder}, -->
<!-- target: {target}, -->
<!-- textContent: {textContent}, -->
<!-- type: {type}, -->
<!-- width: {width}, -->

<!-- svelte-ignore a11y_no_static_element_interactions -->
<span
    class="txfield {cssclass}"
    style={[
        width && `width:${isNaN(Number(width)) ? width : width + 'px'}`,
    ].join('')}

    class:focus={focused}

    onblurcontent={(event: CustomEvent) => {
        console.log('>>> onblurcontent', event);
    }}

    onedit={(event: CustomEvent) => {
        console.log('>>> onedit', event);
    }}

    onenter={(event: CustomEvent) => {
        console.log('>>> onenter', event);
    }}

    onkeydown={(event: KeyboardEvent) => {
        console.log('>>> onkeydown', event);

        if (cedit)
            cedit.focus();
    }}

    onkeydown2={(event: CustomEvent) => {
        console.log('>>> onkeydown2', event);
    }}

    onfocuscontent={(event: CustomEvent) => {
        console.log('>>> onfocuscontent', event);
    }}

    onfocusin={(event: FocusEvent) => {
        console.log('>>> onfocusin', event);
    }}

    onfocusout={(event: FocusEvent) => {
        console.log('>>> onfocusout', event);
    }}
>
    <ContentEdit
        {ariaActivedescendant}
        {ariaAutocomplete}
        {ariaControls}
        {ariaDescribedby}
        {ariaExpanded}
        {ariaHaspopup}
        {ariaLabelledby}
        {ariaLabel}
        {ariaMultiLine}

        {cssclass}
        {id}
        {type}
        {placeholder}
        {length}

        bind:this={cedit}
        bind:focused

        content={textContent}
        propagate={true}

        onBlur={blurHandler}
        onEdit={editHandler}
        onEnter={enterHandler}
        onFocus={focusHandler}
    />
</span>

<style type="text/scss">
.txfield {
    display: inline-block;
    overflow-x: hidden;
    vertical-align: middle;
}
</style>
