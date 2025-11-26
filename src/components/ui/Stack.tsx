
'use client';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { useState, useEffect } from 'react';

interface CardRotateProps {
  children: React.ReactNode;
  onSendToBack: () => void;
  sensitivity: number;
}

function CardRotate({ children, onSendToBack, sensitivity }: CardRotateProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-100, 100], [30, -30]);
  const rotateY = useTransform(x, [-100, 100], [-30, 30]);

  function handleDragEnd(_: never, info: { offset: { x: number; y: number } }) {
    if (Math.abs(info.offset.x) > sensitivity || Math.abs(info.offset.y) > sensitivity) {
      onSendToBack();
    }
  }

  return (
    <motion.div
      className="absolute cursor-grab"
      style={{ x, y, rotateX, rotateY, z: 1 }}
      drag
      dragConstraints={{ top: 0, right: 0, bottom: 0, left: 0 }}
      dragElastic={0.6}
      whileTap={{ cursor: 'grabbing' }}
      onDragEnd={handleDragEnd}
    >
      {children}
    </motion.div>
  );
}

interface StackProps {
  randomRotation?: boolean;
  sensitivity?: number;
  cardDimensions?: { width: number; height: number };
  sendToBackOnClick?: boolean;
  cardsData?: { id: string | number; content: React.ReactNode }[];
  animationConfig?: { stiffness: number; damping: number };
}

export default function Stack({
  randomRotation = false,
  sensitivity = 180,
  cardDimensions = { width: 250, height: 350 },
  cardsData = [],
  animationConfig = { stiffness: 260, damping: 20 },
  sendToBackOnClick = false
}: StackProps) {
  const [cards, setCards] = useState(cardsData);
  const [initialRotations, setInitialRotations] = useState<number[]>([]);

  useEffect(() => {
    // Generate random rotations only on the client
    if (randomRotation) {
      setInitialRotations(cardsData.map(() => Math.random() * 16 - 8));
    }
  }, [cardsData, randomRotation]);


  const sendToBack = (id: string | number) => {
    setCards(prev => {
      const newCards = [...prev];
      const index = newCards.findIndex(card => card.id === id);
      if (index === -1) return newCards;
      const [card] = newCards.splice(index, 1);
      newCards.unshift(card);
      return newCards;
    });
  };
  
  const bringToFront = (id: string | number) => {
    setCards(prev => {
      const newCards = [...prev];
      const index = newCards.findIndex(card => card.id === id);
      if (index === -1) return newCards;
      const [card] = newCards.splice(index, 1);
      newCards.push(card);
      return newCards;
    });
  };

  return (
    <div
      className="relative flex items-center justify-center"
      style={{
        width: cardDimensions.width,
        height: cardDimensions.height,
        perspective: 1000
      }}
    >
      {cards.map((card, index) => {
        const isTopCard = index === cards.length - 1;
        const randomRotate = randomRotation && initialRotations[index] ? initialRotations[index] : 0;
        
        if (isTopCard) {
            return (
              <CardRotate key={card.id} onSendToBack={() => sendToBack(card.id)} sensitivity={sensitivity}>
                <motion.div
                  className="rounded-2xl overflow-hidden"
                  initial={false}
                  transition={{
                    type: 'spring',
                    stiffness: animationConfig.stiffness,
                    damping: animationConfig.damping
                  }}
                  style={{
                    width: cardDimensions.width,
                    height: cardDimensions.height,
                  }}
                >
                  {card.content}
                </motion.div>
              </CardRotate>
            );
        }

        return (
          <motion.div
            key={card.id}
            className="absolute rounded-2xl overflow-hidden"
            onClick={() => {
                if (sendToBackOnClick) {
                    sendToBack(card.id)
                } else {
                    bringToFront(card.id)
                }
            }}
            animate={{
              rotateZ: (cards.length - index - 1) * 4 + randomRotate,
              scale: 1 + index * 0.06 - cards.length * 0.06,
              transformOrigin: 'bottom center',
              x: (index - (cards.length -1) / 2) * 10,
            }}
            initial={false}
            transition={{
              type: 'spring',
              stiffness: animationConfig.stiffness,
              damping: animationConfig.damping
            }}
            style={{
              width: cardDimensions.width,
              height: cardDimensions.height,
              zIndex: index
            }}
          >
            {card.content}
          </motion.div>
        );
      })}
    </div>
  );
}
