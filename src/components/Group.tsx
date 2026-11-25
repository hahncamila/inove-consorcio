import StarIcon from "@mui/icons-material/Star";
import hs from "../assets/images/hs.png";
import MoneyOffCsredOutlinedIcon from "@mui/icons-material/MoneyOffCsredOutlined";
import AltRouteOutlinedIcon from "@mui/icons-material/AltRouteOutlined";
import Groups3OutlinedIcon from "@mui/icons-material/Groups3Outlined";

function Group() {
	return (
		<div
			className="group-container"
			style={{
				background:
					"linear-gradient(to top left, rgba(0, 0, 0, 0.1), transparent)",
			}}>
			<p className="group-title">
				<b>Por que escolher</b> o Grupo I9?
			</p>

			<p className="group-subtitle">
				Conquiste seus objetivos com segurança e planejamento
			</p>

			<div className="consortium-container-group">
				<div className="consortium-card-group">
					<div className="consortium-content-group">
						<img
							src={hs}
							alt="Representantes da HS Consórcios"
							className="consortium-image-group"
						/>
						<h3 className="consortium-title-group">
							Representantes da HS Consórcios
						</h3>
						<p className="consortium-description-group">
							Garantia de solidez e confiabilidade.
						</p>
					</div>
				</div>

				<div className="consortium-card-group">
					<div className="consortium-content-group">
						<div>
							<MoneyOffCsredOutlinedIcon sx={{ fontSize: "4.5rem" }} />
						</div>
						<h3 className="consortium-title-group">Sem Juros</h3>
						<p className="consortium-description-group">
							Um investimento acessível e planejado.
						</p>
					</div>
				</div>

				<div className="consortium-card-group">
					<div className="consortium-content-group">
						<div className="icon-container-group">
							<AltRouteOutlinedIcon sx={{ fontSize: "4.5rem" }} />
						</div>
						<h3 className="consortium-title-group">Flexibilidade</h3>
						<p className="consortium-description-group">
							Planos personalizados para se encaixar no seu orçamento.
						</p>
					</div>
				</div>

				<div className="consortium-card-group">
					<div className="consortium-content-group">
						<div className="icon-container-group">
							<Groups3OutlinedIcon sx={{ fontSize: "4.5rem" }} />
						</div>
						<h3 className="consortium-title-group">Equipe Especializada</h3>
						<p className="consortium-description-group">
							Profissionais prontos para ajudar você em todas as etapas.
						</p>
					</div>
				</div>
			</div>

			<div className="statistics-container-group">
				<div className="statistics-item-group">
					<h1 className="statistics-value-group">+ 1000</h1>
					<p className="statistics-label-group">clientes atendidos</p>
				</div>

				<div className="statistics-item-group">
					<h1 className="statistics-value-group">
						4,9
						<StarIcon sx={{ fontSize: "2rem" }} />
					</h1>
					<p className="statistics-label-group">melhor da região</p>
				</div>
			</div>
			<a
				href="https://wa.me/message/SIJZT4ALUAY2E1?fbclid=PAZXh0bgNhZW0CMTEAAaadbHrVbF5K4Op3PCKO1zpDtC8phhCQ5w_OSgL7jkMpkwuI_TCW_sKokqg_aem_KTGOE-bQPTH-9q_3Cbkr8g"
				target="_blank"
				rel="noopener noreferrer">
				<input
					type="button"
					className="button"
					value="Quero conquistar meu sonho"
				/>
			</a>
		</div>
	);
}

export default Group;
