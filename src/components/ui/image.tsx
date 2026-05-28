import React from "react";

export interface ImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  priority?: boolean;
}

export function Image(props: ImageProps) {
  const { priority, ...rawProps } = props;
  const imgProps: React.ImgHTMLAttributes<HTMLImageElement> = rawProps;
  return (
    <img
      loading={priority ? "eager" : (imgProps.loading || "lazy")}
      {...imgProps}
    />
  );
}
