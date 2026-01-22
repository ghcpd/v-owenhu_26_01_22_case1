import { useParams, Link } from 'react-router-dom';
import { Calendar, Award, BookOpen, Users } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { EquipmentCard } from '@/components/equipment/EquipmentCard';
import { mockUsers, mockEquipment, mockBuilds } from '@/data/mockData';
import { useInventoryStore } from '@/stores/inventoryStore';
import { formatRelativeTime, formatNumber } from '@/lib/formatters';
import ReactMarkdown from 'react-markdown';

export function ProfilePage() {
  const { username } = useParams<{ username: string }>();
  const user = mockUsers.find((u) => u.username === username);
  const { inventory, savedGear } = useInventoryStore();

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-white">User not found</h1>
        <Link to="/" className="text-orange-400 hover:underline mt-4 inline-block">
          Return to home
        </Link>
      </div>
    );
  }

  const userBuilds = mockBuilds.filter((build) => build.authorId === user.id);
  const savedEquipment = mockEquipment.filter((eq) => savedGear.includes(eq.id));

  // For demo, show first 5 items as "published guides"
  const publishedGuides = mockEquipment.slice(0, 5);

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      {/* Profile Header with Banner */}
      <Card className="bg-slate-900/50 border-slate-800 overflow-hidden mb-8">
        <div
          className="h-48 bg-cover bg-center"
          style={{ backgroundImage: `url(${user.banner})` }}
        >
          <div className="h-full bg-gradient-to-t from-slate-900 to-transparent" />
        </div>
        <CardContent className="p-6 -mt-16 relative">
          <div className="flex flex-col md:flex-row gap-6 items-start">
            {/* Avatar */}
            <img
              src={user.avatar}
              alt={user.username}
              className="w-32 h-32 rounded-full border-4 border-slate-900 shadow-xl"
            />

            {/* User Info */}
            <div className="flex-1 space-y-4">
              <div>
                <h1 className="text-3xl font-bold text-white">{user.username}</h1>
                <p className="text-orange-400 font-semibold">{user.title}</p>
              </div>

              <p className="text-gray-300 max-w-2xl">{user.bio}</p>

              <div className="flex items-center space-x-1 text-gray-400 text-sm">
                <Calendar className="h-4 w-4" />
                <span>Joined {formatRelativeTime(user.joinedDate)}</span>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
                <div className="bg-slate-800 p-4 rounded-lg">
                  <div className="flex items-center space-x-2 text-purple-400 mb-2">
                    <BookOpen className="h-5 w-5" />
                    <span className="text-sm font-medium">Items Discovered</span>
                  </div>
                  <p className="text-2xl font-bold text-white">
                    {formatNumber(user.stats.itemsDiscovered)}
                  </p>
                </div>

                <div className="bg-slate-800 p-4 rounded-lg">
                  <div className="flex items-center space-x-2 text-orange-400 mb-2">
                    <Award className="h-5 w-5" />
                    <span className="text-sm font-medium">Builds Created</span>
                  </div>
                  <p className="text-2xl font-bold text-white">
                    {formatNumber(user.stats.topBuildsCreated)}
                  </p>
                </div>

                <div className="bg-slate-800 p-4 rounded-lg">
                  <div className="flex items-center space-x-2 text-blue-400 mb-2">
                    <Users className="h-5 w-5" />
                    <span className="text-sm font-medium">Reputation</span>
                  </div>
                  <p className="text-2xl font-bold text-white">
                    {formatNumber(user.stats.communityReputation)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Content Tabs */}
      <Tabs defaultValue="inventory" className="space-y-6">
        <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-4 bg-slate-900">
          <TabsTrigger value="inventory">My Inventory</TabsTrigger>
          <TabsTrigger value="saved">Saved Gear</TabsTrigger>
          <TabsTrigger value="guides">Published Guides</TabsTrigger>
          <TabsTrigger value="following">Following</TabsTrigger>
        </TabsList>

        {/* My Inventory */}
        <TabsContent value="inventory" className="space-y-6">
          {inventory.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {inventory.map((equipment) => (
                <EquipmentCard key={equipment.id} equipment={equipment} />
              ))}
            </div>
          ) : (
            <Card className="bg-slate-900/50 border-slate-800">
              <CardContent className="p-12 text-center">
                <BookOpen className="h-16 w-16 text-gray-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">No items in inventory</h3>
                <p className="text-gray-400 mb-4">
                  Start adding equipment to your collection by browsing the database.
                </p>
                <Link
                  to="/search"
                  className="inline-block px-6 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-md transition-colors"
                >
                  Browse Equipment
                </Link>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* Saved Gear */}
        <TabsContent value="saved" className="space-y-6">
          {savedEquipment.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {savedEquipment.map((equipment) => (
                <EquipmentCard key={equipment.id} equipment={equipment} />
              ))}
            </div>
          ) : (
            <Card className="bg-slate-900/50 border-slate-800">
              <CardContent className="p-12 text-center">
                <Award className="h-16 w-16 text-gray-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">No saved gear</h3>
                <p className="text-gray-400 mb-4">
                  Bookmark your favorite equipment for quick access later.
                </p>
                <Link
                  to="/"
                  className="inline-block px-6 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-md transition-colors"
                >
                  Discover Items
                </Link>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* Published Guides */}
        <TabsContent value="guides" className="space-y-6">
          <div className="space-y-4">
            {userBuilds.map((build) => (
              <Link key={build.id} to={`/equipment/${build.equipmentId}`}>
                <Card className="bg-slate-900/50 border-slate-800 hover:border-slate-700 transition-colors cursor-pointer">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="text-xl font-bold text-white hover:text-orange-400 transition-colors">
                          {build.title}
                        </h3>
                        <p className="text-sm text-gray-400">{formatRelativeTime(build.createdAt)}</p>
                      </div>
                      <div className="flex items-center space-x-2 text-sm">
                        <span className="text-green-400">↑ {build.upvotes}</span>
                        <span className="text-gray-400">|</span>
                        <span className="text-red-400">↓ {build.downvotes}</span>
                      </div>
                    </div>
                    <div className="prose prose-sm prose-invert max-w-none line-clamp-3">
                      <ReactMarkdown>{build.content}</ReactMarkdown>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </TabsContent>

        {/* Following */}
        <TabsContent value="following" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {mockUsers.slice(1, 5).map((creator) => (
              <Link key={creator.id} to={`/profile/${creator.username}`}>
                <Card className="bg-slate-900/50 border-slate-800 hover:border-slate-700 transition-colors cursor-pointer">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-4">
                      <img
                        src={creator.avatar}
                        alt={creator.username}
                        className="w-16 h-16 rounded-full"
                      />
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-white">{creator.username}</h3>
                        <p className="text-sm text-orange-400">{creator.title}</p>
                        <p className="text-xs text-gray-400 mt-1 line-clamp-1">{creator.bio}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
