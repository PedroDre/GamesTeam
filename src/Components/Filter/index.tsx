import { TouchableOpacityProps } from "react-native";
import { Container, FilterTypeStyleProps, Title } from "./styles";

type Props = TouchableOpacityProps & FilterTypeStyleProps &{
    title: string

}

export function Filter({title, isActive = false, ...rest}: Props) {
    return (
        <Container isActive={isActive} {...rest}>
            <Title>{title}</Title>
        </Container>
    )
}