import { PropsWithChildren } from 'react'

import styles from './StoreLayout.module.scss'
import { Sidebar } from './sidebar/Sidebar'
import { cn } from '@/lib/utils'
import { Header } from './header/Header'

export function StoreLayout({ children }: PropsWithChildren<unknown>) {
	return (
		<div className={cn(`${styles.wrapper}`)}>
			<div className={cn(`${styles.layout}`)}>
				<div
					className={cn(
						`${styles.sidebar} inset-y-0 z-[50] lg:flex w-64`
					)}
				>
					<Sidebar />
				</div>
				<div
					className={cn(
						`${styles.header}  w-full h-[70px] lg:pl-64 inset-y-0 z-[49]`
					)}
				><Header/></div>
				<main className={cn(`lg:pl-64 py-[70px] bg-white`)}>
					{children}
				</main>
			</div>
		</div>
	)
}
