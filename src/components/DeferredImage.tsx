"use client";
import React from "react";
import NextImage, { getImageProps } from "next/image";
import { DeferredImage as Deferred } from "@cloakui/react-primitives/DeferredImage";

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
  return (
    <Deferred
      ref={ref}
      eager={props.preload || props.priority || props.loading === "eager"}
      getFallbackProps={() => getImageProps(props).props}
    >
      <NextImage ref={ref} {...props} />
    </Deferred>
  );
});
