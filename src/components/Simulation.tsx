import {
	Accordion,
	AccordionDetails,
	AccordionSummary,
	Link,
	Typography,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { useEffect, useRef, useState } from "react";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import InstagramIcon from "@mui/icons-material/Instagram";

function Simulation() {
	const [currentAccordion, setCurrentAccordion] = useState<string | null>(null);
	const accordionRefs = useRef<(HTMLDivElement | null)[]>([]);

	const handleChange =
		(panel: string) => (event: React.SyntheticEvent, isExpanded: boolean) => {
			setCurrentAccordion(isExpanded ? panel : null);
		};

	const handleClickOutside = (event: MouseEvent) => {
		if (
			accordionRefs.current &&
			!accordionRefs.current.some(
				(ref) => ref && ref.contains(event.target as Node)
			)
		) {
			setCurrentAccordion(null);
		}
	};

	useEffect(() => {
		document.addEventListener("mousedown", handleClickOutside);
		return () => {
			document.removeEventListener("mousedown", handleClickOutside);
		};
	}, []);

	return (
		<section id="simulation" className="simulation-container">
			<div
				className="accordion-container"
				style={{ borderRadius: "10px !important", overflow: "hidden" }}>
				<p className="simulation-title">
					<b>Perguntas</b> frequentes
				</p>
				<Accordion
					component="div"
					ref={(el: HTMLDivElement | null) => {
						if (el) {
							accordionRefs.current[0] = el;
						}
					}}
					expanded={currentAccordion === "panel1"}
					onChange={handleChange("panel1")}
					sx={{
						borderRadius: "10px !important",
						backgroundColor:
							currentAccordion === "panel1" ? "#333333" : "#000000",
					}}>
					<AccordionSummary
						sx={{ color: "#FFFFFF" }}
						expandIcon={
							<ExpandMoreIcon
								sx={{
									color: "#FFFFFF",
								}}
							/>
						}
						aria-controls="panel1-content"
						id="panel1-header">
						<Typography
							component="span"
							sx={{
								borderRadius: "10px !important",
								fontWeight: currentAccordion === "panel1" ? "bold" : "normal",
							}}>
							Essa plataforma pode rastrear investimentos?
						</Typography>
					</AccordionSummary>
					<AccordionDetails
						sx={{
							borderRadius: "10px !important",
							backgroundColor: "#333333",
							color: "#FFFFFF",
						}}>
						Com certeza, ele oferece rastreamento abrangente de investimentos,
						incluindo atualizações em tempo real, gerenciamento de portfólio e
						sugestões de estratégias personalizadas para otimizar seu
						crescimento financeiro.
					</AccordionDetails>
				</Accordion>

				<Accordion
					component="div"
					ref={(el: HTMLDivElement | null) => {
						if (el) {
							accordionRefs.current[1] = el;
						}
					}}
					expanded={currentAccordion === "panel2"}
					onChange={handleChange("panel2")}
					sx={{
						borderRadius: "15px",
						backgroundColor:
							currentAccordion === "panel2" ? "#333333" : "#000000",
					}}>
					<AccordionSummary
						sx={{ color: "#FFFFFF", borderRadius: "15px" }}
						expandIcon={<ExpandMoreIcon sx={{ color: "#FFFFFF" }} />}
						aria-controls="panel2-content"
						id="panel2-header">
						<Typography
							component="span"
							sx={{
								borderRadius: "15px",
								fontWeight: currentAccordion === "panel2" ? "bold" : "normal",
							}}>
							Essa plataforma oferece planejamento de aposentadoria?
						</Typography>
					</AccordionSummary>
					<AccordionDetails
						sx={{
							backgroundColor: "#333333",
							color: "#FFFFFF",
							borderRadius: "15px",
						}}>
						Certamente, o planejamento de aposentadoria é um aspecto
						significativo dos serviços que oferecemos em nossa plataforma.
						Entendemos a importância de se preparar para a aposentadoria e
						oferecemos planos personalizados para atender às suas necessidades
						específicas.
					</AccordionDetails>
				</Accordion>

				<Accordion
					component="div"
					ref={(el: HTMLDivElement | null) => {
						if (el) {
							accordionRefs.current[2] = el;
						}
					}}
					expanded={currentAccordion === "panel3"}
					onChange={handleChange("panel3")}
					sx={{
						borderRadius: "15px",
						backgroundColor:
							currentAccordion === "panel3" ? "#333333" : "#000000",
					}}>
					<AccordionSummary
						sx={{ color: "#FFFFFF", borderRadius: "15px" }}
						expandIcon={<ExpandMoreIcon sx={{ color: "#FFFFFF" }} />}
						aria-controls="panel3-content"
						id="panel3-header">
						<Typography
							component="span"
							sx={{
								borderRadius: "15px",
								fontWeight: currentAccordion === "panel3" ? "bold" : "normal",
							}}>
							Essa plataforma é gratuita?
						</Typography>
					</AccordionSummary>
					<AccordionDetails
						sx={{
							borderRadius: "15px",
							backgroundColor: "#333333",
							color: "#FFFFFF",
						}}>
						Nossa plataforma fornece uma versão gratuita com ferramentas e
						capacidades essenciais. Para usuários que exigem recursos adicionais
						e suporte premium, temos vários planos pagos disponíveis. Visite
						nossa página de preços para mais detalhes.
					</AccordionDetails>
				</Accordion>

				<Accordion
					component="div"
					ref={(el: HTMLDivElement | null) => {
						if (el) {
							accordionRefs.current[3] = el;
						}
					}}
					expanded={currentAccordion === "panel4"}
					onChange={handleChange("panel4")}
					sx={{
						borderRadius: "15px",
						backgroundColor:
							currentAccordion === "panel4" ? "#333333" : "#000000",
					}}>
					<AccordionSummary
						sx={{ color: "#FFFFFF", borderRadius: "15px" }}
						expandIcon={<ExpandMoreIcon sx={{ color: "#FFFFFF" }} />}
						aria-controls="panel4-content"
						id="panel4-header">
						<Typography
							component="span"
							sx={{
								borderRadius: "15px",
								fontWeight: currentAccordion === "panel4" ? "bold" : "normal",
							}}>
							Como funciona essa plataforma?
						</Typography>
					</AccordionSummary>
					<AccordionDetails
						sx={{
							borderRadius: "15px",
							backgroundColor: "#333333",
							color: "#FFFFFF",
						}}>
						Nossa plataforma automatiza o gerenciamento financeiro categorizando
						transações no registro. Ela oferece relatórios detalhados, definição
						de metas, acompanhamento de progresso e recomendações
						personalizadas. Com criptografia de alto nível e medidas de
						privacidade, seus dados estão seguros.
					</AccordionDetails>
				</Accordion>
			</div>
			<div className="footer">
				<div className="footer-text">
					<p>Direitos autorais Grupo I9. Todos os direitos reservados.</p>
				</div>
				<div className="footer-icons">
					<Link
						href="https://wa.me/message/SIJZT4ALUAY2E1?fbclid=PAZXh0bgNhZW0CMTEAAaadbHrVbF5K4Op3PCKO1zpDtC8phhCQ5w_OSgL7jkMpkwuI_TCW_sKokqg_aem_KTGOE-bQPTH-9q_3Cbkr8g"
						target="_blank"
						color="inherit">
						<WhatsAppIcon cursor="pointer" />
					</Link>
					<Link
						href="https://www.instagram.com/hsconsorcios.i9/"
						target="_blank"
						color="inherit">
						<InstagramIcon cursor="pointer" />
					</Link>
				</div>
			</div>
		</section>
	);
}

export default Simulation;
