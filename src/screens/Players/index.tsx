import { Header } from "src/Components/Header";
import { Container, HeaderList, NumberOfPlayers } from "./styles";
import { Highlight } from "src/Components/Highlight";
import { ButtonIcon } from "src/Components/ButtonIcon";
import { PlusIcon } from "phosphor-react-native";
import { Input } from "src/Components/input";
import { Form } from "./styles";
import { Filter } from "src/Components/Filter";
import { FlatList } from "react-native";
import { useState } from "react";


    export function Players() {
        const [team, setTeam] = useState('Time A');
        const [players, setPlayers] = useState([]);
        return (
            <Container>
                <Header showBackButton/>
                <Highlight 
                    title="Nome da turma"
                    subtitle="Adicione a galera e separe os times" 
                />
                <Form>
                    <Input placeholder="Nome do participante"/>
                    <ButtonIcon icon={PlusIcon}/>
                </Form>
                    <HeaderList>
                    <FlatList
                        data={['Time A', 'Time B']}
                        keyExtractor={item => item}
                        renderItem={({ item }) => (
                            <Filter title={item}
                                    isActive={item === team}
                                    onPress={()=> setTeam(item)}
                            />
                        )}
                        horizontal
                    />
                <NumberOfPlayers> {players.length} </NumberOfPlayers>
            </HeaderList>
            </Container>
        )
}