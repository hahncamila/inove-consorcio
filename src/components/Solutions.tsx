import HouseOutlinedIcon from "@mui/icons-material/HouseOutlined";
import DirectionsCarOutlinedIcon from "@mui/icons-material/DirectionsCarOutlined";
import AssignmentOutlinedIcon from "@mui/icons-material/AssignmentOutlined";
import InsightsOutlinedIcon from "@mui/icons-material/InsightsOutlined";

function Solutions() {
	return (
		<section id="solutions" className="solutions-container">
			<p className="sessionTitleSolutions">
				<b>Soluções Perfeitas</b> para o seu <br /> planejamento financeiro
			</p>

			<div className="consortium-container">
				<div className="consortium-card">
					<div className="consortium-content">
						<div>
							<HouseOutlinedIcon
								className="icon-container-consortium"
								sx={{ fontSize: "3rem" }}
							/>
						</div>
						<h2 className="consortium-title">Consórcios de Imóveis</h2>
						<p className="consortium-description">
							Casa própria, apartamento, terrenos e imóveis comerciais. Sem
							juros, com parcelas que cabem no seu bolso. Reforma e construção.
						</p>
					</div>
				</div>

				<div className="consortium-card">
					<div className="consortium-content">
						<div>
							<DirectionsCarOutlinedIcon
								className="icon-container-consortium"
								sx={{ fontSize: "3rem" }}
							/>
						</div>
						<h2 className="consortium-title">Consórcios de Veículos</h2>
						<p className="consortium-description">
							Carros, motos, caminhões e utilitários. Veículos novos ou usados
							com flexibilidade de crédito.
						</p>
					</div>
				</div>

				<div className="consortium-card">
					<div className="consortium-content">
						<div>
							<AssignmentOutlinedIcon
								className="icon-container-consortium"
								sx={{ fontSize: "3rem" }}
							/>
						</div>
						<h2 className="consortium-title">Consórcios para Outros Bens</h2>
						<p className="consortium-description">
							Maquinário agrícola, placas solares e embarcações. Para quem busca
							soluções diferenciadas de investimento.
						</p>
					</div>
				</div>

				<div className="consortium-card">
					<div className="consortium-content">
						<div className="icon-container-consortium">
							<InsightsOutlinedIcon
								className="icon-container-consortium"
								sx={{ fontSize: "3rem" }}
							/>
						</div>
						<h2 className="consortium-title">Consultoria em Investimentos</h2>
						<p className="consortium-description">
							Planejamento financeiro personalizado. Assessoria para alocar seus
							recursos de forma segura e eficiente.
						</p>
					</div>
				</div>
			</div>

			{/*<input
				style={{ marginTop: "40px" }}
				type="button"
				className="button"
				value="Simule o meu consórcio"
			/>*/}
		</section>
	);
}

export default Solutions;
