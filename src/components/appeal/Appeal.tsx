import styled from "styled-components";

type AppealPropsType = {
    $title?: string
}

export const Appeal = (props: AppealPropsType) => {
  return (
    <StyledAppeal>
      {props.$title}
    </StyledAppeal>
  );
};

const StyledAppeal = styled.h2``