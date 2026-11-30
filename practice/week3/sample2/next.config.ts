<<<<<<< HEAD
import type { NextConfig } from "next";

// 라우트 단위 정적/동적을 빌드 결과(○/ƒ)로 확인하기 위해 Cache Components OFF
const nextConfig: NextConfig = {
  /* config options here */
=======
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  devIndicators: false,
>>>>>>> 5b4d0fa646a033191ea6eeb23a495ae5fc3c83ff
};

export default nextConfig;
