import { TouchableOpacity } from "react-native";
import { css } from "styled-components";
import styled from "styled-components/native";

export type FilterTypeStyleProps = {
    isActive?: boolean;
}

export const Container = styled(TouchableOpacity)<FilterTypeStyleProps>`
    ${({ isActive, theme }) => isActive && css`
    border: 1px solid ${theme.COLORS.GREEN_700};
`} 

    border-radius: 7px;
    margin-right: 12px;

    height: 38px;
    widht: 70px;

    aling-items: center;
    justify-content: center;
`
export const Title = styled.Text`
    text-transform: uppercase;

    font-family: ${({ theme }) => theme.FONT_FAMILY.BOLD};
    font-size: ${({ theme }) => theme.FONT_SIZE.SM}px;
    color : ${({ theme }) => theme.COLORS.WHITE};
`
