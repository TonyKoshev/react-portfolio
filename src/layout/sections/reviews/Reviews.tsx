import styled from "styled-components";
import { Banner } from "../../../components/banner/Banner";
import { FlexWrapper } from "../../../components/FlexWrapper";
import clientPhoto from "../../../assets/images/4el.jpg";
import { myTheme } from "../../../styles/Theme.styled";
import satisfactionClients from "../../../assets/images/100percent.png";
import clientsOnWorldwide from "../../../assets/images/plus80.png";
import projectsDone from "../../../assets/images/743.png";
import { Icon } from "../../../components/icon/Icon";

export const Reviews = () => {
  return (
    <StyledReviews>
      <FlexWrapper>
        <ClientPhoto src={clientPhoto} />
        <CommentBlock>
            <Icon $viewBox="0 0 50 40" $width="50px" $height="75px" $iconId={"quotes"}/> 
          <Comment>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu
            turpis molestie, dictum est a, mattis tellus. Sed dignissim, metus
            nec fringilla accumsan, risus sem sollicitudin lacus, ut interdum
            tellus elit sed risus. Maecenas eget condimentum velit, sit amet
            feugiat lectus. Class aptent taciti sociosqu ad litora torquent
          </Comment>
          <FlexWrapper>
          <Icon $viewBox="0 0 50 40" $width="40px" $height="40px" $iconId={"arrow-left"} />
          <Icon $viewBox="0 0 50 40" $width="40px" $height="40px" $iconId={"arrow-right"} />
          </FlexWrapper>
        </CommentBlock>
        <FlexWrapper $direction="column">
          <Banner
            $titleValue="Satisfaction Clients"
            $direction="column-reverse"
            $imageSrc={satisfactionClients}
            $imgWidth="130px"
            $imgHeight="60px"
          ></Banner>
          <Banner
            $titleValue="Clients On Worldwide"
            $direction="column-reverse"
            $imageSrc={clientsOnWorldwide}
            $imgWidth="100px"
            $imgHeight="60px"
          ></Banner>
          <Banner
            $titleValue="Projects Done"
            $direction="column-reverse"
            $imageSrc={projectsDone}
            $imgWidth="70px"
            $imgHeight="60px"
          ></Banner>
        </FlexWrapper>
      </FlexWrapper>
    </StyledReviews>
  );
};

const StyledReviews = styled.section`
  background-color: ${myTheme.colors.grey.main};
  height: 80vh;
`;

const ClientPhoto = styled.img`
  width: 390px;
  height: 390px;
  object-fit: cover;
`;
const CommentBlock = styled.div`
display: flex;
flex-direction: column;
`;

const Comment = styled.p``;
