import { useGSAP } from "@gsap/react";
import "../styles/ClipText.css";
import img01 from "../assets/img/img01.png";
import img02 from "../assets/img/img02.png";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
gsap.registerPlugin(useGSAP,ScrollTrigger);
const ClipText = () => {
    const containerRef = useRef(null);
    useGSAP(()=>{
        const tl = gsap.timeline();
        tl.fromTo(".mask-layer",{
            clipPath: 'inset(100% 100% 100% 100%)'
        },{
            clipPath: 'inset(0% 0% 0% 0%)'
        });
        tl.fromTo("img",{
            width: '0',
            scale: '0'
        },{
            width: 'auto',
            scale: '1'
        });
        tl.to(".color-txt",{
            color: 'rgb(40, 55, 169)'
        },"<");
        ScrollTrigger.create({
            animation: tl,
            trigger: containerRef.current,
            start: "center center",
            end: "+=3000",
            pin:true,
            scrub:1,
            markers:true
        });
    },{scope:containerRef});
    return (
        <section id="clip-txt" ref={containerRef}>
            <div className="mask-layer">
                <div className="txt-content">
                    <p>그 동안 고객과 셀러의 연결성을 강화하기 위해</p>
                    <p>독립적이고 자율적인 연합군처럼 움직여 왔지만</p>
                    <p className="txt-wrap">
                        <span className="color-txt">생성형 Ai 플레이</span>
                        <img src={img01} alt="생성형AI플레이" />
                        를 기반으로 한
                        <span className="color-txt">One Team</span>
                        <img src={img02} alt="OnrTime" />
                        으로서
                    </p>
                    <p>시너지 극대화에 최선을 다하고 있습니다.</p>
                </div>
            </div>
        </section>
    )
}

export default ClipText