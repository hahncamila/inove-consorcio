import StarIcon from "@mui/icons-material/Star";
import AdsClickIcon from "@mui/icons-material/AdsClick";
import TipsAndUpdatesIcon from "@mui/icons-material/TipsAndUpdates";
import VolunteerActivismIcon from "@mui/icons-material/VolunteerActivism";
import "../index.css";

function About() {
	return (
		<section
			id="about"
			style={{
				background:
					"linear-gradient(to top left, rgba(0, 0, 0, 0.1), transparent)",
				paddingBottom: "60px",
			}}>
			<div className="container" style={{ cursor: "default" }}>
				<div className="card">
					<h1>+ 1000</h1>
					<p>clientes atendidos</p>
				</div>
				<div className="card">
					<h1
						style={{
							display: "flex",
							justifyContent: "center",
							alignItems: "center",
						}}>
						4,9 <StarIcon sx={{ fontSize: "2rem" }} />
					</h1>
					<p>melhor da região</p>
				</div>
			</div>
			<p className="sessionTitleAbout" style={{ cursor: "default" }}>
				<b className="sessionTitleAbout">Sobre</b> o Grupo I9
			</p>

			<p className="textAbout" style={{ cursor: "default" }}>
				Somos
				<strong> especialistas em consórcios e investimentos, </strong>
				com a missão de transformar os sonhos de nossos clientes em conquistas
				reais.
				<br />
				<br />
				Representamos a<b> HS Consórcios, </b>uma das maiores administradoras do
				Brasil, e oferecemos soluções completas para quem deseja
				<b> investir de forma segura e eficiente.</b>
			</p>

			<div className="about-container">
				<div className="about-card">
					<div className="about-icon">
						<AdsClickIcon sx={{ fontSize: "100px" }} />
					</div>
					<div>
						<div className="about-title">Nossa Missão</div>
						<div className="about-description">
							Proporcionar aos nossos clientes acesso a bens e serviços de alto
							valor, ajudando a construir patrimônio e realizar sonhos.
						</div>
					</div>
				</div>
				<div className="about-card">
					<div className="about-icon">
						<TipsAndUpdatesIcon sx={{ fontSize: "100px" }} />
					</div>
					<div>
						<div className="about-title">Nossa Visão</div>
						<div className="about-description">
							Ser reconhecidos como referência em consórcios e investimentos,
							garantindo excelência no atendimento e nos resultados.
						</div>
					</div>
				</div>
				<div className="about-card">
					<div className="about-icon">
						<VolunteerActivismIcon sx={{ fontSize: "100px" }} />
					</div>
					<div>
						<div className="about-title">Nossos Valores</div>
						<div className="about-description">
							Compromisso com os clientes;
							<br />
							Planejamento financeiro eficiente;
							<br />
							Inovação e resultados concretos;
							<br />
							Ética e transparência;
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
export default About;
