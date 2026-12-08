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
    return text === '\n' ? '' : text.replace(/\r\n/g, '\n');
}

function blurHandler(content: string, event: FocusEvent) {
}

function editHandler(content: string, event: KeyboardEvent) {

    textContent = content;

    if ( typeof onChange === 'function' ) {
        onChange(lineReplacer(textContent));
    }
}

function enterHandler(content: string, event: KeyboardEvent) {
}

function focusHandler(content: string, event: FocusEvent) {
}

export const componentName = 'TextField';

export function getText() {
    return textContent;
}

export function setText(content: string) {
    textContent = content;
}
export function focus() {
    if (cedit)
        cedit.focus();
}

</script>

<span
    class="txfield {cssclass}"
    style={[
        width && `width:${isNaN(Number(width)) ? width : width + 'px'}`,
    ].join('')}

    class:focus={focused}

    onblurcontent={(event: CustomEvent) => {
    }}

    onedit={(event: CustomEvent) => {
    }}

    onenter={(event: CustomEvent) => {
    }}

    onkeydown={(event: KeyboardEvent) => {

        if (cedit)
            cedit.focus();
    }}

    onkeydown2={(event: CustomEvent) => {
    }}

    onfocuscontent={(event: CustomEvent) => {
    }}

    onfocusin={(event: FocusEvent) => {
    }}

    onfocusout={(event: FocusEvent) => {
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
