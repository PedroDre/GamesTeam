import { useState } from "react";
import { FlatList } from "react-native";

import { Header } from "src/Components/Header";
import { Highlight } from "src/Components/Highlight";
import { GroupCard } from "src/Components/GroupCard";

import { Container } from "./style";
import { ListEmpty } from "src/Components/ListEmpty";
import { Button } from "src/Components/Button";


export function Groups() {
  const [groups, setGroups] = useState(['Galera do CS']);
  return(
    <Container>
      <Header />
      <Highlight title="Turmas" subtitle="Jogue com a sua turma"/>
      <FlatList
        data={groups}
        keyExtractor={item => item}
        renderItem={({ item }) => (
          <GroupCard title={item}/>
        )}
        ListEmptyComponent={() => (
          <ListEmpty message="Cadastre a primeira Turma"/>
        )}
      />
       <Button title="Criar nova Turma" />    
      </Container>
  )
}  