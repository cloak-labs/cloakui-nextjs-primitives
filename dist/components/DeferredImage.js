"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import React from "react";
import NextImage, { getImageProps } from "next/image";
import { DeferredImage as Deferred } from "@cloakui/react-primitives/DeferredImage";
/** Retain image geometry and no-JS content without fetching inactive slide media. */
export const DeferredImage = React.forwardRef(function DeferredImage(props, ref) {
    // Next's vw shortcut cannot infer calc/min/max expressions. Preserve the
    // CSS length while retaining small srcset candidates for calculated sizes.
    if (props.sizes && /(?:calc|min|max|clamp)\(/.test(props.sizes)) {
        props = {
            ...props,
            sizes: props.sizes.replace(/(^|\s)(\d+(?:\.\d+)?)vw/g, "$1calc($2vw)"),
        };
    }
    return (_jsx(Deferred, { ref: ref, eager: props.preload || props.priority || props.loading === "eager", getFallbackProps: () => getImageProps(props).props, children: _jsx(NextImage, { ref: ref, ...props }) }));
});
