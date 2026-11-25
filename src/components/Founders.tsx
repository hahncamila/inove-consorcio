import React from "react";
import guilhermeImage from "../assets/images/guilherme.png";
import denisImage from "../assets/images/denis.png";
function Founders() {
	return (
		<div className="container-founders">
			<p className="sessionTitleFounders">
				<b>As mentes</b> por trás do Grupo I9
			</p>

			<div className="founders-container">
				<div className="founder-card">
					<div className="founder-content">
						<img src={denisImage} alt="Denis" className="founder-image" />
						<div className="founder-details">
							<h2 className="founder-name">Denis</h2>
							<p className="founder-role">Especialista em Consórcios</p>
							<div className="divider"></div>
							<p className="founder-description">
								Com anos de experiência no mercado de consórcios, ele é a face
								do Grupo I9 e responsável por conectar clientes às melhores
								oportunidades. Sua paixão por planejamento financeiro e seu
								compromisso com resultados garantem um atendimento humanizado e
								eficaz.
							</p>
						</div>
					</div>
				</div>

				<div className="founder-card">
					<div className="founder-content">
						<img
							src={guilhermeImage}
							alt="Luiz"
							className="founder-image-guilherme"
						/>
						<div className="founder-details">
							<h2 className="founder-name">Luiz Guilherme</h2>
							<p className="founder-role">Especialista em Investimentos</p>
							<div className="divider"></div>
							<p className="founder-description">
								Um profissional altamente qualificado, com profundo conhecimento
								em estratégias de investimento. Ele atua como o suporte técnico
								e consultivo, garantindo que os consórcios sejam vistos como uma
								solução financeira inteligente e segura.
							</p>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
export default Founders;
