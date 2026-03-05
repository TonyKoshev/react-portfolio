import styled from "styled-components";
import { myTheme } from "../../styles/Theme.styled";
import { Menu } from "../../components/menu/Menu";
import { Logo } from "../../components/logo/Logo";
import { FlexWrapper } from "../../components/FlexWrapper";
import { Button } from "../../components/Button";
import { Icon } from "../../components/icon/Icon";
import bgPhoto from "../../assets/images/Rectangle3.jpg";
import { Appeal } from "../../components/appeal/Appeal";

const menuItems = ["Home", "About", "Services"];

export const Header = () => {
  return (
    <HeaderBackground>
      <StyledHeader>
        <FlexWrapper $justify="space-between">
          <Logo />
          <Menu menuItems={menuItems} />
          <Button $backgroundColor={myTheme.buttonColors.primary}>
            
          </Button>
        </FlexWrapper>
        <HeaderContent>
          <Appeal $title="Hello! I’m Zarror Nibors" />
          <Text>
            I’am freelance web developer based in Indonesia who loves to craft
            attractive design experiences for the web.
          </Text>
          <FlexWrapper>
          <Button $backgroundColor={myTheme.buttonColors.primary}>
            <Icon
              $width="20px"
              $height="20px"
              $viewBox="0 0 20 20"
              $iconId={"mail"}
            ></Icon>
            Email me
          </Button>
          <Button $backgroundColor={myTheme.buttonColors.transparent}>
            <Icon
              $width="20px"
              $height="20px"
              $viewBox="0 0 20 20"
              $iconId={"download"}
            ></Icon>
            Download CV
          </Button>
          </FlexWrapper>
        </HeaderContent>
        <MyImage src={bgPhoto} />
      </StyledHeader>
    </HeaderBackground>
  );
};

const HeaderBackground = styled.div`
  background-color: ${myTheme.colors.grey.main};
  width: 100%;
  position: relative;
  z-index: 1;
`;

const StyledHeader = styled.header`
  min-height: 100vh;
`;

const HeaderContent = styled.div`
  display: flex;
  flex-direction: column;
`;

const Text = styled.p``;

const MyImage = styled.img`
  position: absolute;
  top: 0;
  right: 0;
  z-index: -1;
  width: 50%;
  height: 100%;
  object-fit: cover;
`;
