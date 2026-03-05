import styled from "styled-components";
import { Icon } from "../../../components/icon/Icon";
import { myTheme } from "../../../styles/Theme.styled";

export const Skills = () => {
  return (
    <StyledSkills>
      <Icon $iconId={"figma"} />
      <Icon $iconId={"html"} />
      <Icon $iconId={"css"} />
      <Icon $iconId={"sass"} />
      <Icon $iconId={"react"} />
    </StyledSkills>
  );
};

const StyledSkills = styled.section`
min-height: 30vh;
background-color: ${myTheme.colors.black.main};
display: flex;
justify-content: space-around;

`