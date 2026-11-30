import { jsx as _jsx } from "react/jsx-runtime";
import React from "react";
import { ImageFrame, } from "@cloakui/react-primitives/ImageFrame";
import { DeferredImage } from "./DeferredImage";
import { Link } from "./Link";
export const Image = React.forwardRef(function Image({ href, target, caption, cntrElement, cntrRef, cntrClassName, cntrStyle, captionClassName, onClick, width = 800, height = 400, quality = 75, priority = false, placeholder, blurDataURL, ...props }, ref) {
    return (_jsx(ImageFrame, { href,
        target,
        caption,
        cntrElement,
        cntrRef,
        cntrClassName,
        cntrStyle,
        captionClassName,
        onClick, linkComponent: Link, children: _jsx(DeferredImage, { ...props, ref: ref, width: props.fill ? undefined : width, height: props.fill ? undefined : height, quality: quality, priority: priority, placeholder: placeholder === "blur" && blurDataURL ? "blur" : "empty", blurDataURL: blurDataURL }) }));
});
Image.displayName = "Image";
