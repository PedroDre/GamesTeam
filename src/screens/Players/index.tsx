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
import { PlayerCard } from "src/Components/PlayerCard";
import { ListEmpty } from "src/Components/ListEmpty";
import { Button } from "src/Components/Button";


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

            <FlatList 
                data={players}
                keyExtractor={item => item}
                renderItem={({ item }) => (
                    <PlayerCard name={item}/>
                )}
                ListEmptyComponent={() => (
                    <ListEmpty message="Não há pessoas nesse time"/>
                )}
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={[{ 
                    paddingBottom: 150 },
                    players.length === 0 && { flex: 1 }
                ]}
            />

            <Button title="Remover turma" type='SECONDARY'/>
            </Container>
        )
}