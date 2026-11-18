import { useEffect, useState } from 'react';
import styled, { keyframes } from 'styled-components';
import BalloonIcon from '../assets/img/dongdongpark.png';

// 气球轻轻上下飘
const Float = keyframes`
  0%, 100% {
    transform: translateY(0) rotate(-5deg);
  }
  50% {
    transform: translateY(-5px) rotate(5deg);
  }
`;
// 向外扩散的光圈
const Ripple = keyframes`
  0% {
    transform: scale(1);
    opacity: 0.8;
  }
  70%, 100% {
    transform: scale(1.75);
    opacity: 0;
  }
`;

const StyledWrapper = styled.a`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 0.8rem;
  .badge {
    position: relative;
    display: block;
    width: 36px;
    height: 36px;
    animation: ${Float} 3s ease-in-out infinite;
    &::before,
    &::after {
      content: '';
      position: absolute;
      inset: 0;
      border-radius: 10px;
      border: 2px solid rgba(255, 255, 235, 0.85);
      animation: ${Ripple} 2.4s ease-out infinite;
      pointer-events: none;
    }
    &::after {
      animation-delay: 1.2s;
    }
  }
  img {
    position: relative;
    display: block;
    width: 36px;
    height: 36px;
    border-radius: 10px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.35);
    transition: transform 0.25s ease;
  }
  .tip {
    position: absolute;
    top: 50%;
    right: calc(100% + 14px);
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 7px 11px;
    border-radius: 8px;
    background: rgba(25, 22, 28, 0.88);
    box-shadow: 0 4px 14px rgba(0, 0, 0, 0.3);
    white-space: nowrap;
    text-align: right;
    pointer-events: none;
    opacity: 0;
    visibility: hidden;
    transform: translate(8px, -50%);
    transition:
      opacity 0.25s ease,
      transform 0.25s ease,
      visibility 0.25s;
    &::after {
      content: '';
      position: absolute;
      top: 50%;
      right: -5px;
      width: 10px;
      height: 10px;
      background: inherit;
      transform: translateY(-50%) rotate(45deg);
      border-radius: 2px;
    }
    strong {
      font-size: 13px;
      font-weight: bold;
      letter-spacing: 1px;
    }
    small {
      font-size: 11px;
      opacity: 0.75;
    }
  }
  &:hover,
  &:focus-visible {
    .badge {
      animation-play-state: paused;
    }
    img {
      transform: scale(1.12);
    }
  }
  &:hover .tip,
  &:focus-visible .tip,
  &.peek .tip {
    opacity: 1;
    visibility: visible;
    transform: translate(0, -50%);
  }
  @media (prefers-reduced-motion: reduce) {
    .badge,
    .badge::before,
    .badge::after {
      animation: none;
    }
  }
`;

// 每次打开页面只自动亮一次提示，从分享页返回首页时不再弹
let peeked = false;

const IconDongDongPark = () => {
  const [peek, setPeek] = useState(false);
  useEffect(() => {
    if (peeked) return;
    peeked = true;
    const showTimer = setTimeout(() => setPeek(true), 2500);
    const hideTimer = setTimeout(() => setPeek(false), 7000);
    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  return (
    <StyledWrapper
      className={peek ? 'peek' : undefined}
      href="https://dongdongpark.com"
      target="_blank"
      rel="noopener"
      aria-label="创作者的最新力作：动动乐园"
    >
      <span className="badge">
        <img src={BalloonIcon} alt="动动乐园" />
      </span>
      <span className="tip" role="tooltip">
        <strong>创作者的最新力作</strong>
        <small>动动乐园 · 摄像头体感小游戏</small>
      </span>
    </StyledWrapper>
  );
};

export default IconDongDongPark;
