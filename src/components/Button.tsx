import styled from "styled-components";

type ButtonPropsType = {
    $backgroundColor?: string,
    $color?: string,
    $width?: string,
    $justify?: string,
    $align?: string,
    $gap?: string
}


export const Button = styled.button<ButtonPropsType>`
border-style: none;
display: flex;
justify-content: ${props => props.$justify};
align-items: ${props => props.$align};
background-color: ${props => props.$backgroundColor || "auto"};
color: ${props => props.$color};
width: ${props => props.$width};
gap: ${props => props.$gap || "0"};
`