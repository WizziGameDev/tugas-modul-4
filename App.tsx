import { useState } from "react";
import { NativeBaseProvider, Box, VStack, Button, Text, HStack, StatusBar } from "native-base";
import List from "./screens/list";
import Article from "./screens/article";
import Header from "./components/header";

const App = () => {
  const [page, setPage] = useState<"list" | "article">("list");
  const [drawerOpen, setDrawerOpen] = useState(false);

  const changePage = (pageName: "list" | "article") => {
    setPage(pageName);
    setDrawerOpen(false);
  };

  return (
    <NativeBaseProvider>
      <StatusBar backgroundColor="#AA0002" barStyle="light-content" />
      
      <Header onMenuPress={() => setDrawerOpen(!drawerOpen)} />

      <HStack flex={1}>
        {drawerOpen && (
          <Box width={300} bg="#222222" safeArea p={5} justifyContent="flex-start" shadow={2} >
            <VStack space={4}>
              <Button onPress={() => changePage("list")}>List</Button>
              <Button onPress={() => changePage("article")}>Article</Button>
              <Button colorScheme="red" onPress={() => setDrawerOpen(false)}>
                Close
              </Button>
            </VStack>
          </Box>
        )}

        <Box flex={1} p={4}>
          {page === "list" ? <List /> : page === "article" ? <Article /> : null}
        </Box>
      </HStack>
    </NativeBaseProvider>
  );
};

export default App;
