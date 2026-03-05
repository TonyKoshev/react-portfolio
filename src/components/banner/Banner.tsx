import styled from "styled-components";

type BannerPropsType = {
  $direction?: string;
  $imageSrc?: string;
  $titleValue?: string;
  $width?: string;

  $imgWidth?: string;
  $imgHeight?: string;
};

export const Banner = (props: BannerPropsType) => {
  return (
    <StyledBanner $width={props.$width} $direction={props.$direction}>
      <BannerImg
        src={props.$imageSrc}
        $imgWidth={props.$imgWidth}
        $imgHeight={props.$imgHeight}
      />
      <BannerTitle>{props.$titleValue}</BannerTitle>
    </StyledBanner>
  );
};

const StyledBanner = styled.div<BannerPropsType>`
  display: flex;
  flex-direction: ${(props) => props.$direction || "column"};
  width: ${(props) => props.$width || "fit-content"};
`;

const BannerImg = styled.img<BannerPropsType>`
  width: ${(props) => props.$imgWidth || "40px"};
  height: ${(props) => props.$imgHeight || "40px"};
  object-fit: contain;
`;

const BannerTitle = styled.h2<BannerPropsType>``;
