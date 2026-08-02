import { DashboardHeader } from '../../../widgets/dashboard-header'
import { DashboardStats } from '../../../widgets/dashboard-stats'
import { OrderList } from '../../../widgets/order-list/ui/OrderList'
import { OrderToolbar } from '../../../widgets/order-toolbar'
import { DashboardHeaderGroup } from './DasboardHeaderGroup'
import { DashboardContainer } from './DashboardContainer'

export const DashboardPage = () => {
  return (
    <DashboardContainer>
      <OrderToolbar />
      <DashboardHeaderGroup>
        <DashboardHeader />
        <DashboardStats />
        <OrderList />
      </DashboardHeaderGroup>
    </DashboardContainer >
  )
}