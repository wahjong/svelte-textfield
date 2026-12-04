<script module lang="ts">
export type AriaAutocomplete = 'none' | 'inline' | 'list' | 'both';
export type AriaExpanded = boolean | null;
export type AriaHaspopup = 'dialog' | 'menu' | 'grid' | 'listbox' | 'tree' | boolean | null;
</script>

<script lang="ts">
import { onMount } from 'svelte';
import { contenteditable } from './actions/contenteditable';
import { html_entity_encode } from './actions/htmlentities';

type Props = {
    ariaActivedescendant?: string;
    ariaAutocomplete?: AriaAutocomplete;
    ariaControls?: string;
    ariaDescribedby?: string;
    ariaExpanded?: AriaExpanded;
    ariaHaspopup?: AriaHaspopup;
    ariaLabel?: string;
    ariaLabelledby?: string;
    ariaMultiLine?: boolean;
    content?: string;
    cssclass?: string;
    focused: boolean;
    id?: string;
    length?: string;
    placeholder?: string;
    propagate: boolean;
    type: 'lines' | 'line';

    onBlur: (content: string, event: FocusEvent) => void;
    onEdit: (content: string, event: KeyboardEvent) => void;
    onEnter: (content: string, event: KeyboardEvent) => void;
    onFocus: (content: string, event: FocusEvent) => void;
}

let {
    ariaActivedescendant,
    ariaAutocomplete,
    ariaControls,
    ariaDescribedby,
    ariaExpanded,
    ariaHaspopup,
    ariaLabel,
    ariaLabelledby,
    ariaMultiLine,

    content = '',
    cssclass,
    focused = $bindable(false),
    id,
    length,
    placeholder,
    propagate = false,
    type = 'line',

    onEdit,
    onEnter,
    onBlur,
    onFocus,

}: Props = $props();

let editor = $state<HTMLSpanElement>();
let label = $state<HTMLLabelElement | null>(null);
let isempty = $state<boolean>();

export function focus() {
    if (editor)
        editor.focus();
}

onMount(async () => {
    label = document.querySelector(`label[for="${id}"]`);
    if (label) {
        label.addEventListener('click', clickLabel);
    }
});

$effect(() => {
    if (!editor) return;

    if (html_entity_encode(editor.innerText) != content) {
        editor.innerHTML = content ? content.replace(/\r?\n/ig, '<br>') : '';
    }
});

function selectAll(element: HTMLElement) {
    element.focus();
}

function clickLabel(event: MouseEvent) {
    if (!editor) return;

    selectAll(editor);
}

</script>

<span
    {id}
    bind:this={editor}
    class:isempty

    aria-activedescendant={ariaActivedescendant}
    aria-autocomplete={ariaAutocomplete}
    aria-controls={ariaControls}
    aria-describedby={ariaDescribedby}
    aria-expanded={ariaExpanded}
    aria-haspopup={ariaHaspopup}
    aria-label={ariaLabel}
    aria-labelledby={ariaLabelledby}
    aria-multiline={ariaMultiLine}

    class={cssclass}
    contenteditable="true"
    role="textbox"
    spellcheck="false"
    tabindex="0"

    data-length={length}
    data-placeholder={placeholder}
    data-type={type}

    use:contenteditable={type}

    onblur={(event) => {

        focused = document.activeElement === editor;

        const selection = window.getSelection();

        if (selection) {
            selection.removeAllRanges();
        }

        if (onBlur)
            onBlur(content, event);
    }}

    onclick={(event) => {
        if (!propagate) event.stopPropagation();
    }}

    onedit={(event) => {

        isempty = event.detail.html === '\n';

        onEdit(event.detail.html, event.detail.origin);
    }}

    onenter={(event) => {

        onEnter(event.detail.html, event.detail.origin);
    }}

    onfocus={(event) => {

        const target = event.target as Element;
        const html = target.innerHTML;

        if (placeholder) {
            html == placeholder && (target.innerHTML = '');
        }

        if (editor) {
            focused = document.activeElement === editor;
            selectAll(editor);
        }

        onFocus(html, event);
    }}

    onfocusin={(event) => {
    }}

    onfocusout={(event) => {
    }}

    onkeydown2={(event) => {
    }}
></span>

<style type="text/scss">
span {
    cursor: text;
    display: block;
}

[contenteditable] {
    border: 1px dotted transparent;
    mix-blend-mode: multiply;
    position: relative;
}

[contenteditable]:empty:before,
[contenteditable].isempty:before {
    color: #666;
    content: attr(data-placeholder);
    position: absolute;
    white-space: nowrap;
}
</style>
