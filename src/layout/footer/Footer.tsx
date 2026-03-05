import styled from "styled-components";
import { myTheme } from "../../styles/Theme.styled";
import { Appeal } from "../../components/appeal/Appeal";
import { Icon } from "../../components/icon/Icon";
import { Form } from "../../components/form/Form";
import { FlexWrapper } from "../../components/FlexWrapper";

export const Footer = () => {
  return (
    <StyledFooter>
      <FlexWrapper $justify="space-around">
        <LinksWrapper>
        <Appeal $title="Let’s Connect" />
        <FlexWrapper $gap="10px">
          <Icon
            $width="25px"
            $height="25px"
            $viewBox="0 0  25 25"
            $iconId={"dribble"}
          />
          <Icon
            $width="25px"
            $height="25px"
            $viewBox="0 0  25 25"
            $iconId={"upwork"}
          />
          <Icon
            $width="25px"
            $height="25px"
            $viewBox="0 0  25 25"
            $iconId={"youtube"}
          />
          <Icon
            $width="25px"
            $height="25px"
            $viewBox="0 0  25 25"
            $iconId={"linkedin"}
          />
          <Icon
            $width="25px"
            $height="25px"
            $viewBox="0 0  25 25"
            $iconId={"github"}
          />

        </FlexWrapper>
        </LinksWrapper>
        <Form />
      </FlexWrapper>
      <Copyright>Created by Zarror | All Reserved!</Copyright>
    </StyledFooter>
  );
};

const StyledFooter = styled.footer`
  min-height: 40vh;
  background-color: ${myTheme.colors.black.main};
`;

const LinksWrapper = styled.div`
  display: flex;
  flex-direction: column;
`;

const Copyright = styled.span``
