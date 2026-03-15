'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

import styles from './Navigation.module.scss'
import { IMenuItem } from './menu.interface'
import { cn } from '@/lib/utils'

interface MenuItemProps {
	item: IMenuItem
}

export function MenuItem({ item }: MenuItemProps) {
	const pathName = usePathname()

	return (
		<Link href={item.link} className={cn(styles.route)}>
			MenuItem
		</Link>
	)
}
