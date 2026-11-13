import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React from "react";
import { DeferredImage } from "./DeferredImage";
import { Link } from "./Link";
import { cx } from "@cloakui/styles";
export const Image = React.forwardRef(({ src, href, target, width = 800, height = 400, alt, caption, quality = 75, priority = false, placeholder = "empty", blurDataURL, className, style, cntrElement, cntrRef, cntrClassName, cntrStyle, captionClassName, onClick, ...props }, ref) => {
    const Wrapper = caption ? "figure" : "div"; // important for accessiblity reasons to wrap image with <figure> when it has an accompanying caption
    const elementOnClick = React.isValidElement(cntrElement)
        ? cntrElement.props.onClick
        : undefined;
    const instanceOnClick = onClick;
    const cntrProps = {
        className: cx("group relative flex flex-col", onClick && "cursor-pointer", React.isValidElement(cntrElement)
            ? cntrElement.props.className
            : undefined, cntrClassName), // this relative wrapper is important
        style: {
            ...(React.isValidElement(cntrElement)
                ? cntrElement.props.style
                : undefined),
            ...cntrStyle,
        },
        onClick: elementOnClick || instanceOnClick
            ? (e) => {
                elementOnClick?.(e);
                instanceOnClick?.(e);
            }
            : undefined,
    };
    const imageProps = {
        src,
        className,
        style,
        width: props.fill ? undefined : width,
        height: props.fill ? undefined : height,
        alt,
        quality,
        priority,
        // prevent user error by not allowing placeholder == 'blur' when user hasn't defined a blurDataURL
        placeholder: (placeholder == "blur" && blurDataURL ? "blur" : "empty"),
        blurDataURL,
        ...props,
    };
    const children = (_jsxs(_Fragment, { children: [_jsx(Link, { href: href, ...(href ? { target, className: "h-full relative" } : {}), fallbackAs: React.Fragment, children: _jsx(DeferredImage, { ref: ref, ...imageProps }) }), caption && (_jsx("figcaption", { className: captionClassName, dangerouslySetInnerHTML: {
                    __html: caption,
                } }))] }));
    if (React.isValidElement(cntrElement)) {
        return React.cloneElement(cntrElement, { ...cntrProps, ref: cntrRef }, children);
    }
    if (cntrElement) {
        return React.createElement(cntrElement, { ...cntrProps, ref: cntrRef }, children);
    }
    return (_jsx(Wrapper, { ...cntrProps, ref: cntrRef, children: children }));
});
Image.displayName = "Image";
