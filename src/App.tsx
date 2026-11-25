import ResponsiveAppBar from "./components/ResponsiveAppBar";
import Banner from "./components/Banner";
import About from "components/About";
import Founders from "components/Founders";
import Solutions from "components/Solutions";
import Group from "components/Group";
import { CssBaseline, ThemeProvider } from "@mui/material";
import theme from "styles/theme";
import Simulation from "components/Simulation";

function App() {
	return (
		<ThemeProvider theme={theme}>
			<CssBaseline />
			<ResponsiveAppBar />
			<Banner />
			<About />
			<Founders />
			<Solutions />
			<Group />
			<Simulation />
		</ThemeProvider>
	);
}

export default App;
