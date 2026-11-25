import { useEffect, useState } from "react";
import banner from "../assets/images/home-lp.png";
import bannerMobile from "../assets/images/home-mobile.png";

function Banner() {
	const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

	useEffect(() => {
		const handleResize = () => {
			setIsMobile(window.innerWidth <= 768);
		};

		window.addEventListener("resize", handleResize);
		return () => {
			window.removeEventListener("resize", handleResize);
		};
	}, []);

	return (
		<div className="banner">
			{isMobile ? (
				<img src={bannerMobile} alt="Banner Mobile" className="banner-img" />
			) : (
				<img src={banner} alt="Banner" className="banner-img" />
			)}

			<div className="banner-content">
				<p className="textBannerPrincipal">
					O Grupo I9 <br /> Transforma Seus <br /> Planos em Conquistas
				</p>
				<p className="textBanner">
					A solução ideal para quem deseja <br /> investir de forma{" "}
					<b>segura e planejada</b>.
				</p>
				<p className="textBanner">
					Especialistas em consórcios e <br /> investimentos.
				</p>
				<a
					href="https://wa.me/message/SIJZT4ALUAY2E1?fbclid=PAZXh0bgNhZW0CMTEAAaadbHrVbF5K4Op3PCKO1zpDtC8phhCQ5w_OSgL7jkMpkwuI_TCW_sKokqg_aem_KTGOE-bQPTH-9q_3Cbkr8g"
					target="_blank"
					rel="noopener noreferrer">
					<input
						type="button"
						className="button-banner"
						value="Quero conquistar meu sonho"
					/>
				</a>
			</div>
		</div>
	);
}

export default Banner;
