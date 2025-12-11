'use client';

import React from 'react';
import Image from 'next/image';
import { Parallax } from '@/components/parallax';
import { useLenis, LenisScrollFn } from '@studio-freight/react-lenis';

/**
 * The ImageList component displays a series of images inside
 * Parallax wrappers and provides a button to scroll to the last image.
 */
const ImageList: React.FC = () => {
  // Type: lenis is an instance exposing scrollTo() etc.
  const lenis = useLenis((({ scroll }) => {
    // called every scroll
    // console.log(scroll);
  }) as LenisScrollFn);

  const handleScrollToLast = () => {
    if (lenis) {
      // scrollTo signature: (target: string | number | HTMLElement, options?)
      lenis.scrollTo('#last-image', { lerp: 0.01 });
    }
  };

  return (
    <>
      <button
        onClick={handleScrollToLast}
        className="bg-white text-black capitalize p-4 font-semibold text-xl mt-16 hover:bg-white/90"
      >
        scroll to anchor
      </button>

      <Parallax speed={1} className="self-start">
        <Image
          src="https://picsum.photos/600/400?random=1"
          alt="Image"
          width={600}
          height={400}
          priority
          sizes="50vw"
        />
      </Parallax>

      <Parallax speed={-2} className="self-end overflow-hidden">
        <Image
          src="https://picsum.photos/600/400?random=2"
          alt="Image"
          width={600}
          height={400}
          priority
          sizes="50vw"
        />
      </Parallax>

      <Parallax speed={-1} className="self-center">
        <Image
          src="https://picsum.photos/400/600?random=3"
          alt="Image"
          width={400}
          height={600}
          sizes="50vw"
        />
      </Parallax>

      <Parallax speed={-1} className="self-start">
        <Image
          src="https://picsum.photos/600/400?random=4"
          alt="Image"
          width={600}
          height={400}
          sizes="50vw"
        />
      </Parallax>

      <Parallax speed={-2} className="self-end">
        <Image
          src="https://picsum.photos/600/400?random=5"
          alt="Image"
          width={600}
          height={400}
          sizes="50vw"
        />
      </Parallax>

      <Parallax speed={2} className="self-start">
        <Image
          src="https://picsum.photos/600/400?random=6"
          alt="Image"
          width={600}
          height={400}
          sizes="50vw"
        />
      </Parallax>

      <Parallax speed={-1} className="self-center">
        <Image
          src="https://picsum.photos/400/600?random=7"
          alt="Image"
          width={400}
          height={600}
          sizes="50vw"
        />
      </Parallax>

      <Parallax speed={1} className="self-end">
        <Image
          src="https://picsum.photos/600/400?random=8"
          alt="Image"
          width={600}
          height={400}
          sizes="50vw"
        />
      </Parallax>

      <Parallax speed={-12} className="self-start">
        <Image
          src="https://picsum.photos/600/400?random=9"
          alt="Image"
          width={600}
          height={400}
          sizes="50vw"
          id="last-image"
        />
      </Parallax>

      <Parallax speed={-1} className="self-center">
        <Image
          src="https://picsum.photos/400/600?random=10"
          alt="Image"
          width={400}
          height={600}
          sizes="50vw"
        />
      </Parallax>
    </>
  );
};

export default ImageList;