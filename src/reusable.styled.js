import styled from "styled-components";

export const Button = styled.button`
  background-color: ${(props) => props.bg};
  color: white;
  border: none;
  padding: 8px 14px;
  border-radius: 4px;
  cursor: pointer;
`;

export const Container = styled.div`
  flex: ${(props) => props.flex};
`;