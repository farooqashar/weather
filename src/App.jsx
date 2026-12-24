import "./App.css";
import Home from "./pages/Home.jsx";
import { ApolloClient, ApolloProvider, HttpLink, InMemoryCache } from "@apollo/client";

function App() {
  const client = new ApolloClient({
    cache: new InMemoryCache(),
    link: new HttpLink({ uri: "https://graphql-weather-api.herokuapp.com/" }),
  });

  return (
    <ApolloProvider client={client}>
      <Home />
    </ApolloProvider>
  );
}

export default App;
