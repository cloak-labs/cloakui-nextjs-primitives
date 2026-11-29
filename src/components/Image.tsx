import React from "react";
import type NextImage from "next/image";
import {
  ImageFrame,
  type ImageFrameProps,
} from "@cloakui/react-primitives/ImageFrame";
import { DeferredImage } from "./DeferredImage";
import { Link } from "./Link";

export type { ImageCntrRef } from "@cloakui/react-primitives/ImageFrame";
export type ImageProps = Omit<ImageFrameProps, "children" | "linkComponent"> &
  React.ComponentProps<typeof NextImage> & { srcSet?: string };

export const Image = React.forwardRef<HTMLImageElement, ImageProps>(
  function Image(
    {
      href,
      target,
      caption,
      cntrElement,
      cntrRef,
      cntrClassName,
      cntrStyle,
      captionClassName,
      onClick,
      width = 800,
      height = 400,
      quality = 75,
      priority = false,
      placeholder,
      blurDataURL,
      ...props
    },
    ref,
  ) {
    return (
      <ImageFrame
        {...{
          href,
          target,
          caption,
          cntrElement,
          cntrRef,
          cntrClassName,
          cntrStyle,
          captionClassName,
          onClick,
        }}
        linkComponent={Link}
      >
        <DeferredImage
          {...props}
          ref={ref}
          width={props.fill ? undefined : width}
          height={props.fill ? undefined : height}
          quality={quality}
          priority={priority}
          placeholder={placeholder === "blur" && blurDataURL ? "blur" : "empty"}
          blurDataURL={blurDataURL}
        />
      </ImageFrame>
    );
  },
);

Image.displayName = "Image";
