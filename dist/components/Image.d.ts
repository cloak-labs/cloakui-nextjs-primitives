import React from "react";
import type NextImage from "next/image";
import { type ImageFrameProps } from "@cloakui/react-primitives/ImageFrame";
export type { ImageCntrRef } from "@cloakui/react-primitives/ImageFrame";
export type ImageProps = Omit<ImageFrameProps, "children" | "linkComponent"> & React.ComponentProps<typeof NextImage> & {
    srcSet?: string;
};
export declare const Image: React.ForwardRefExoticComponent<Omit<ImageProps, "ref"> & React.RefAttributes<HTMLImageElement>>;
//# sourceMappingURL=Image.d.ts.map