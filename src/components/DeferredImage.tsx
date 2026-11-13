"use client";
import React from "react";
import NextImage, { getImageProps } from "next/image";
import { ImageLoadingContext } from "@cloakui/react-primitives/ImageLoadingContext";
const blank = "data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=";

/** Retain image geometry and no-JS content without fetching inactive slide media. */
export const DeferredImage = React.forwardRef<
  HTMLImageElement,
  React.ComponentProps<typeof NextImage>
>(function DeferredImage(props, ref) {
  // Next's vw shortcut cannot infer calc/min/max expressions. Preserve the
  // CSS length while retaining small srcset candidates for calculated sizes.
  if (props.sizes && /(?:calc|min|max|clamp)\(/.test(props.sizes)) {
    props = {
      ...props,
      sizes: props.sizes.replace(/(^|\s)(\d+(?:\.\d+)?)vw/g, "$1calc($2vw)"),
    };
  }
  const allowed = React.useContext(ImageLoadingContext);
  const seen = React.useRef(allowed);
  React.useEffect(() => {
    if (allowed) seen.current = true;
  }, [allowed]);
  if (
    allowed ||
    seen.current ||
    props.preload ||
    props.priority ||
    props.loading === "eager"
  ) {
    return <NextImage ref={ref} {...props} />;
  }
  // Inactive images need geometry, not NextImage's client lifecycle. Use plain
  // markup for both the placeholder and the no-JS fallback, avoiding two image
  // components worth of hydration/effects for every inactive slide.
  const { props: fallbackProps } = getImageProps(props);
  return (
    <>
      <img
        {...fallbackProps}
        ref={ref}
        src={blank}
        srcSet={undefined}
        onLoad={undefined}
        onError={undefined}
        data-deferred-image=""
      />
      <noscript>
        <style>{"img[data-deferred-image]{display:none}"}</style>
        <img {...fallbackProps} />
      </noscript>
    </>
  );
});
