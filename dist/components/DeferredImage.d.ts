import React from "react";
/** Retain image geometry and no-JS content without fetching inactive slide media. */
export declare const DeferredImage: React.ForwardRefExoticComponent<Omit<Omit<React.DetailedHTMLProps<React.ImgHTMLAttributes<HTMLImageElement>, HTMLImageElement>, "alt" | "height" | "loading" | "ref" | "src" | "srcSet" | "width"> & {
    src: string | import("next/dist/shared/lib/get-img-props").StaticImport;
    alt: string;
    width?: number | `${number}`;
    height?: number | `${number}`;
    fill?: boolean;
    loader?: import("next/image").ImageLoader;
    quality?: number | `${number}`;
    preload?: boolean;
    priority?: boolean;
    loading?: "eager" | "lazy" | undefined;
    placeholder?: import("next/dist/shared/lib/get-img-props").PlaceholderValue;
    blurDataURL?: string;
    unoptimized?: boolean;
    overrideSrc?: string;
    onLoadingComplete?: import("next/dist/shared/lib/get-img-props").OnLoadingComplete;
    layout?: string;
    objectFit?: string;
    objectPosition?: string;
    lazyBoundary?: string;
    lazyRoot?: string;
} & React.RefAttributes<HTMLImageElement>, "ref"> & React.RefAttributes<HTMLImageElement>>;
//# sourceMappingURL=DeferredImage.d.ts.map