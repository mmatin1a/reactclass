import Image from "../components/Image"
import logo from "../assets/logo.png"
import Container from "../components/Container"
import Flex from "../components/Flex"


const Footer = () => {
  return (

<div className="bg-[#243049] py-7"> 

    <Container> 

        <Flex className={'justify-between items-center'}> 
        

            <div className="">

                <Image imgSrc={logo}/>

            </div>

            <div className="text-white">

                <h2>© 2026 Al-Amin. Built with React, Node.js & lots of ☕</h2>

            </div>

            <div className="text-white">

                <ul className="flex gap-10 items-center-safe">
                    <li>GitHub</li>
                    <li>LinkedIn</li>
                    <li>Twitter</li>
                    <li>Resume</li>
                </ul>

            </div>

        </Flex>

    </Container>
     


</div>


  )
}

export default Footer