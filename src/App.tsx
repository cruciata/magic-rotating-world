/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { 
  Bird, 
  Cat, 
  Dog, 
  Fish, 
  Flower, 
  Leaf, 
  Rabbit, 
  Sprout, 
  Trees, 
  Turtle, 
  Plus, 
  Trash2, 
  RotateCw,
  Wind,
  Crown,
  Sparkles
} from 'lucide-react';

// 定义物品类型
interface RotatingItem {
  id: number;
  type: 'animal' | 'plant';
  tier?: 'common' | 'rare' | 'legendary';
  icon: React.ReactNode;
  x: number;
  y: number;
  rotationSpeed: number;
  scale: number;
  color: string;
}

const COLORS = [
  'text-pink-500', 'text-blue-500', 'text-green-500', 
  'text-yellow-500', 'text-purple-500', 'text-orange-500',
  'text-red-500', 'text-teal-500'
];

const ANIMALS = [
  { icon: <Bird size={48} />, name: '小鸟' },
  { icon: <Cat size={48} />, name: '小猫' },
  { icon: <Dog size={48} />, name: '小狗' },
  { icon: <Fish size={48} />, name: '小鱼' },
  { icon: <Rabbit size={48} />, name: '兔子' },
  { icon: <Turtle size={48} />, name: '乌龟' },
];

const PLANTS = [
  { icon: <Flower size={48} />, name: '花朵' },
  { icon: <Leaf size={48} />, name: '叶子' },
  { icon: <Sprout size={48} />, name: '嫩芽' },
  { icon: <Trees size={48} />, name: '小树' },
];

const WangHaiyiIcon = ({ tier }: { tier?: 'common' | 'rare' | 'legendary' }) => (
  <div className={`relative w-16 h-16 flex items-center justify-center ${
    tier === 'rare' ? 'drop-shadow-[0_0_15px_rgba(59,130,246,0.8)]' : 
    tier === 'legendary' ? 'drop-shadow-[0_0_25px_rgba(234,179,8,0.9)]' : ''
  }`}>
    {/* 皇冠 - 仅传说级 */}
    {tier === 'legendary' && (
      <motion.div 
        animate={{ y: [0, -5, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute -top-6 z-20 text-yellow-500"
      >
        <Crown size={24} fill="currentColor" />
      </motion.div>
    )}

    {/* 发光背景 - 稀有和传说 */}
    {(tier === 'rare' || tier === 'legendary') && (
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ repeat: Infinity, duration: 3 }}
        className={`absolute inset-0 rounded-full blur-xl ${
          tier === 'rare' ? 'bg-blue-400' : 'bg-yellow-400'
        }`}
      />
    )}

    {/* 身体 */}
    <div className="absolute w-14 h-16 bg-[#FDE2E4] rounded-t-full rounded-b-2xl border-2 border-black z-10" />
    {/* 耳朵 */}
    <div className="absolute -top-1 -left-1 w-5 h-4 bg-black rounded-full -rotate-12 z-10" />
    <div className="absolute -top-1 -right-1 w-5 h-4 bg-black rounded-full rotate-12 z-10" />
    {/* 眼睛 */}
    <div className="absolute top-4 left-1 w-7 h-7 bg-white rounded-full border border-black flex items-center justify-center z-10">
      <div className="w-2 h-2 bg-black rounded-full" />
    </div>
    <div className="absolute top-4 right-1 w-7 h-7 bg-white rounded-full border border-black flex items-center justify-center z-10">
      <div className="w-2 h-2 bg-black rounded-full" />
    </div>
    {/* 鼻子 */}
    <div className="absolute top-10 w-6 h-4 bg-[#FFB3C1] rounded-full border border-black flex justify-around items-center px-1 z-10">
      <div className="w-1.5 h-1.5 bg-black rounded-full" />
      <div className="w-1.5 h-1.5 bg-black rounded-full" />
    </div>
    {/* 腮红 */}
    <div className="absolute top-10 left-0 w-3 h-2 bg-[#FF8FA3] rounded-full blur-[1px] opacity-60 z-10" />
    <div className="absolute top-10 right-0 w-3 h-2 bg-[#FF8FA3] rounded-full blur-[1px] opacity-60 z-10" />
    {/* 嘴巴 */}
    <div className="absolute bottom-1 w-2 h-4 bg-black rounded-full z-10" />
  </div>
);

export default function App() {
  const [items, setItems] = useState<RotatingItem[]>([]);
  const [isRotating, setIsRotating] = useState(true);
  const [congratsMessage, setCongratsMessage] = useState<string | null>(null);
  const [eventActive, setEventActive] = useState<'wind' | 'speed' | null>(null);
  const [speedMultiplier, setSpeedMultiplier] = useState(1);

  // 随机事件系统
  useEffect(() => {
    const triggerRandomEvent = () => {
      const rand = Math.random();
      if (rand < 0.05) { // 5% 几率触发风
        setEventActive('wind');
        // 风吹过，所有物品向右移动
        setItems(prev => prev.map(item => ({
          ...item,
          x: (item.x + 200) % window.innerWidth
        })));
        setTimeout(() => setEventActive(null), 3000);
      } else if (rand < 0.10) { // 5% 几率触发加速
        setEventActive('speed');
        setSpeedMultiplier(4);
        setTimeout(() => {
          setEventActive(null);
          setSpeedMultiplier(1);
        }, 4000);
      }
    };

    const interval = setInterval(triggerRandomEvent, 10000); // 每10秒尝试触发一次
    return () => clearInterval(interval);
  }, []);

  // 添加一个随机物品
  const addItem = (category: 'animal' | 'plant') => {
    if (category === 'animal') {
      const rand = Math.random();
      let tier: 'common' | 'rare' | 'legendary' | null = null;
      let message = "";

      if (rand < 0.01) {
        tier = 'legendary';
        message = "【传说级】恭喜你召唤到了王海一（传说）！";
      } else if (rand < 0.04) { // 1% + 3%
        tier = 'rare';
        message = "【稀有级】恭喜你召唤到了王海一（稀有）！";
      } else if (rand < 0.14) { // 1% + 3% + 10%
        tier = 'common';
        message = "【普通级】恭喜你召唤到了王海一（普通）！";
      }

      if (tier) {
        const newItem: RotatingItem = {
          id: Date.now(),
          type: 'animal',
          tier,
          icon: <WangHaiyiIcon tier={tier} />,
          x: Math.random() * (window.innerWidth - 100) + 50,
          y: Math.random() * (window.innerHeight - 200) + 100,
          rotationSpeed: (Math.random() * 15 + 5) * (Math.random() > 0.5 ? 1 : -1),
          scale: tier === 'legendary' ? 2 : tier === 'rare' ? 1.7 : 1.4,
          color: '',
        };
        setItems(prev => [...prev, newItem]);
        triggerWangHaiyi(message, tier);
        return;
      }
    }

    const list = category === 'animal' ? ANIMALS : PLANTS;
    const randomTemplate = list[Math.floor(Math.random() * list.length)];
    
    const newItem: RotatingItem = {
      id: Date.now(),
      type: category,
      icon: randomTemplate.icon,
      x: Math.random() * (window.innerWidth - 100) + 50,
      y: Math.random() * (window.innerHeight - 200) + 100,
      rotationSpeed: (Math.random() * 10 + 2) * (Math.random() > 0.5 ? 1 : -1),
      scale: Math.random() * 0.5 + 0.8,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
    };

    setItems(prev => [...prev, newItem]);
  };

  // 清空所有物品
  const clearItems = () => setItems([]);

  const triggerWangHaiyi = (message: string, tier: 'common' | 'rare' | 'legendary') => {
    setCongratsMessage(message);
    
    // 喷射礼花
    const duration = tier === 'legendary' ? 6 * 1000 : 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = (tier === 'legendary' ? 100 : 50) * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);

    // 5秒后关闭消息
    setTimeout(() => setCongratsMessage(null), 5000);
  };

  return (
    <div className="relative w-full h-screen overflow-hidden font-sans select-none">
      {/* 随机事件视觉反馈 */}
      <AnimatePresence>
        {eventActive === 'wind' && (
          <motion.div
            initial={{ x: -1000, opacity: 0 }}
            animate={{ x: 1000, opacity: 0.3 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute inset-0 pointer-events-none z-20 flex flex-col justify-around overflow-hidden"
          >
            {[...Array(10)].map((_, i) => (
              <div key={i} className="h-1 bg-white/50 w-64 rounded-full blur-sm ml-[-200px]" style={{ marginTop: `${Math.random() * 100}px` }} />
            ))}
          </motion.div>
        )}
        {eventActive === 'speed' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 pointer-events-none z-20 bg-yellow-400/10 flex items-center justify-center"
          >
            <div className="flex items-center gap-4 text-yellow-600 font-bold text-4xl animate-pulse">
              <Sparkles size={48} />
              狂暴加速中！
              <Sparkles size={48} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* 背景装饰 */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute top-10 left-10 w-64 h-64 bg-yellow-200 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-green-200 rounded-full blur-3xl" />
      </div>

      {/* 标题 */}
      <header className="absolute top-8 left-0 right-0 z-10 flex flex-col items-center">
        <motion.h1 
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-5xl md:text-6xl font-bold text-green-800 drop-shadow-sm mb-2"
        >
          奇妙旋转世界
        </motion.h1>
        <p className="text-green-600 text-lg">点击下方按钮，召唤你的小伙伴吧！</p>
      </header>

      {/* 旋转舞台 */}
      <div className="absolute inset-0">
        <AnimatePresence>
          {items.map((item) => (
            <motion.div
              key={item.id}
              initial={{ scale: 0, opacity: 0, rotate: 0 }}
              animate={{ 
                scale: item.scale, 
                opacity: 1,
                rotate: isRotating ? 360 : 0,
                x: item.x - 24, // 居中修正
                y: item.y - 24
              }}
              exit={{ scale: 0, opacity: 0, rotate: 720 }}
              transition={{ 
                rotate: {
                  repeat: Infinity,
                  duration: Math.abs(20 / (item.rotationSpeed * speedMultiplier)),
                  ease: "linear"
                },
                scale: { duration: 0.5, type: "spring" },
                x: eventActive === 'wind' ? { duration: 2, ease: "easeOut" } : { duration: 0.3 }
              }}
              className={`absolute cursor-move ${item.color} drop-shadow-lg`}
              style={{ originX: 0.5, originY: 0.5 }}
              drag
              dragConstraints={{ left: 0, right: window.innerWidth, top: 0, bottom: window.innerHeight }}
            >
              {item.icon}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* 控制面板 */}
      <div className="absolute bottom-12 left-0 right-0 flex justify-center items-center gap-4 px-4">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => addItem('animal')}
          className="flex items-center gap-2 bg-pink-500 hover:bg-pink-600 text-white px-6 py-4 rounded-2xl shadow-xl transition-colors text-xl font-bold"
        >
          <Plus size={24} />
          召唤动物
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => addItem('plant')}
          className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-6 py-4 rounded-2xl shadow-xl transition-colors text-xl font-bold"
        >
          <Plus size={24} />
          召唤植物
        </motion.button>

        <div className="w-px h-12 bg-green-200 mx-2 hidden md:block" />

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsRotating(!isRotating)}
          className={`flex items-center gap-2 ${isRotating ? 'bg-blue-500' : 'bg-gray-500'} text-white px-6 py-4 rounded-2xl shadow-xl transition-colors text-xl font-bold`}
        >
          {isRotating ? <RotateCw size={24} className="animate-spin-slow" /> : <Wind size={24} />}
          {isRotating ? '停止旋转' : '开始旋转'}
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.1, rotate: 5 }}
          whileTap={{ scale: 0.9 }}
          onClick={clearItems}
          className="flex items-center gap-2 bg-red-400 hover:bg-red-500 text-white px-6 py-4 rounded-2xl shadow-xl transition-colors text-xl font-bold"
        >
          <Trash2 size={24} />
          清空世界
        </motion.button>
      </div>

      {/* 提示信息 */}
      {items.length === 0 && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
        >
          <div className="text-center bg-white/50 backdrop-blur-md p-8 rounded-3xl border-2 border-dashed border-green-300">
            <p className="text-2xl text-green-700 mb-2">世界空荡荡的...</p>
            <p className="text-green-600">快点击下方的按钮添加一些生命吧！</p>
          </div>
        </motion.div>
      )}

      {/* 底部装饰 */}
      <div className="absolute bottom-0 left-0 right-0 h-4 bg-green-600/20" />

      {/* 祝贺弹窗 */}
      <AnimatePresence>
        {congratsMessage && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 50 }}
            className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none"
          >
            <div className="bg-white/90 backdrop-blur-xl p-10 rounded-[40px] shadow-2xl border-4 border-yellow-400 flex flex-col items-center gap-6 pointer-events-auto max-w-lg text-center">
              <div className={`p-6 rounded-full ${
                congratsMessage.includes('传说') ? 'bg-yellow-200 animate-pulse shadow-[0_0_30px_rgba(234,179,8,0.5)]' : 
                congratsMessage.includes('稀有') ? 'bg-blue-100' : 'bg-gray-100'
              }`}>
                <WangHaiyiIcon tier={
                  congratsMessage.includes('传说') ? 'legendary' : 
                  congratsMessage.includes('稀有') ? 'rare' : 'common'
                } />
              </div>
              <h2 className={`text-3xl md:text-4xl font-bold animate-bounce ${
                congratsMessage.includes('传说') ? 'text-yellow-600' : 
                congratsMessage.includes('稀有') ? 'text-blue-600' : 'text-gray-700'
              }`}>
                {congratsMessage}
              </h2>
              <button 
                onClick={() => setCongratsMessage(null)}
                className="mt-4 px-8 py-3 bg-yellow-500 text-white rounded-full font-bold hover:bg-yellow-600 transition-colors"
              >
                太棒了！
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
