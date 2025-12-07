import styled from 'styled-components/native';


export const Container = styled.View`
    flex: 1;
    background-color: ${({ theme }) => theme.COLORS.GRAY_600};
    padding: 24px;
`

export const Form = styled.View`
    width: 100%;
    background-color: ${({ theme }) => theme.COLORS.GRAY_700};

    flex-direction: row;
    justify-content: center;

    border-radius: 7px;
`

export const HeaderList = styled.View`
    widht: 100%;

    flex-direction: row;
    alingn-items: center;

    margin-top: 32px;
`

export const NumberOfPlayers = styled.Text`
    color: ${({ theme }) => theme.COLORS.GRAY_200};
    font-family: ${({ theme }) => theme.FONT_FAMILY.REGULAR};
    font-size: ${({ theme }) => theme.FONT_SIZE.SM}px;
`
