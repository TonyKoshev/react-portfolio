import styled from "styled-components";
import { Button } from "../Button";
import { myTheme } from "../../styles/Theme.styled";
import { Icon } from "../icon/Icon";
import type { ReactNode } from "react";


export const Form = () => {
  return (
    <StyledForm>
        <Label>Your name:<Field type="text"/></Label>
      <Label>Your email  address:<Field type="email"/></Label>
      <Label>Tell about the project:<Field type="textarea"/></Label>
      <Button $align="center" $gap="10px" $width="150px" $backgroundColor={myTheme.buttonColors.transparent}>Send
        <Icon $width="30px" $height="30px" $viewBox="0 0  50 50" $iconId={"arrow-right"} />
      </Button>
    </StyledForm>
  );
};

type FieldPropsType = {
    type: string,
    placeholder?: string
}

type LabelPropsType = {
  children: ReactNode
}

const Label = (props: LabelPropsType) => {
    return (<label>
        {props.children}
    </label>)
}

const Field = (props: FieldPropsType) => {
    
      if (props.type === "textarea") {
    return <StyledTextarea />
  }
    return (
        <StyledField type={props.type} />
    );
};

const StyledForm = styled.form`
display:flex;
flex-direction: column;
`

const StyledField = styled.input`
display: block;
`

const StyledTextarea = styled.textarea`
display: block;
`