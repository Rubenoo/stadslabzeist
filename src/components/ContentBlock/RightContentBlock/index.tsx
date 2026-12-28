import { Row, Col } from "antd";
import { SvgIcon } from "../../../common/SvgIcon";
import { ContentBlockProps } from "../types";
import { Reveal } from "react-awesome-reveal";
import { RightBlockContainer, Content, ContentWrapper } from "./styles";

const RightBlock = ({
  title,
  content,
  icon,
  secondContent,
  id,
  backgroundcolor,
  backgroundsvg,
  fadeRight,
  titleSize,
  person,
  button,
}: ContentBlockProps) => {
  return (
    <RightBlockContainer
      backgroundsvg={backgroundsvg}
      backgroundcolor={backgroundcolor}
    >
      <Reveal className="w-100" from={fadeRight ? "right" : "left"}>
        <Row
          justify={person ? "space-around" : "space-between"}
          align={person ? "middle" : "top"}
          id={id}
        >
          <Col
            className={
              person ? "d-flex align-items-center justify-content-center" : ""
            }
            lg={11}
            md={11}
            sm={11}
            xs={24}
          >
            <ContentWrapper>
              <h6 style={titleSize ? { fontSize: titleSize } : {}}>{title}</h6>
              <Content>{content}</Content>
            </ContentWrapper>
          </Col>
          <Col lg={11} md={11} sm={12} xs={24}>
            {secondContent ? (
              secondContent
            ) : (
              <SvgIcon src={icon} width="100%" height="100%" />
            )}
          </Col>
        </Row>
      </Reveal>
      {button}
    </RightBlockContainer>
  );
};

export default RightBlock;
