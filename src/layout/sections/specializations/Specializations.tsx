import styled from "styled-components";
import { myTheme } from "../../../styles/Theme.styled";
import { Specialization } from "../../../components/specialization/specialization";
import { FlexWrapper } from "../../../components/FlexWrapper";
import { Banner } from "../../../components/banner/Banner";
import yearsExperienceWorking from "../../../assets/images/4plus.png"

export const Specializations = () => {
  return (
    <StyledSpecializations>
      <Banner $imgWidth="130px" $imgHeight="120px" $titleValue="Years Experience Working" $imageSrc={yearsExperienceWorking}></Banner>
      <MainTitle>
        Developer and Designer, specialized in UI/UX and Web Developer
      </MainTitle>
      <FlexWrapper>
        <Specialization />
        <Specialization />
        <Specialization />
      </FlexWrapper>
    </StyledSpecializations>
  );
};

const StyledSpecializations = styled.section`
  min-height: 50vh;
  background-color: ${myTheme.colors.grey.main};
`;

const MainTitle = styled.h1``;
