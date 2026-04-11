import { useState, type ComponentPropsWithoutRef } from 'react'
import clsx from 'clsx'
import s from './LikeBtn.module.css'
import HeartLiked from '../../../assets/heartLiked'
import Heart from '../../../assets/heart'

type Props = {
  isLiked: boolean
  isVisible: boolean
} & ComponentPropsWithoutRef<'button'>

export const LikeButton = ({ isLiked, className, isVisible, ...rest }: Props) => {

  const [isHovered, setIsHovered] = useState(false)

  return (
    <button
      className={clsx(s.likeBtn, isVisible && s.visible, className)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      {...rest}
    >
      {isHovered || isLiked ? <HeartLiked /> : <Heart />}
    </button>
  )
}