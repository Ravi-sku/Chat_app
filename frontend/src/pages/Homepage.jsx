
import { MessageSquare, Users, Search } from "lucide-react";
import { useChatStore } from "../store/useChatStore";

const Homepage = () => {
  const {users,isUsersLoading}=useChatStore()
  return (
    <div className="h-full w-full min-h-0 bg-base-100">

      <div className="h-full w-full flex overflow-hidden">

        {/* CONTACT SIDEBAR */}
        <aside className="w-72 md:w-80 shrink-0 h-full
          border-r border-base-300 flex flex-col">

          {/* Header */}
          <div className="p-4 border-b border-base-300">

            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                <Users size={20} />
                <h2 className="text-lg font-semibold">
                  Contacts
                </h2>
              </div>

              <span className="text-xs text-base-content/50">
                10 online
              </span>
            </div>

            {/* Search */}
            <label className="input input-bordered flex items-center gap-2 w-full">
              <Search size={17} className="opacity-50" />
              <input
                type="text"
                placeholder="Search contacts..."
                className="grow"
              />
            </label>

            <p className="text-xs text-base-content/50 mt-4">
              Show online only
            </p>

          </div>
          {!isUsersLoading && 
          (<div className="flex-1 min-h-0 overflow-y-auto p-2"  >

            {/* Is contact UI ko apne contacts.map() mein use karna */}
            {users.map((user)=>
            {return (

            
              <div key={user._id} className="flex items-center gap-3 p-3
              rounded-lg hover:bg-base-200 cursor-pointer">

              <div className="avatar">
                <div className="w-11 rounded-full">
                  <img src={user.profilePic} alt="Contact" />
                </div>
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-semibold truncate" >
                  {user.fullName}
                </h3>

                <p className="text-xs text-base-content/50">
                  Online
                </p>
              </div>

              <span className="w-2 h-2 rounded-full bg-success" />

            </div>
           ) })}

          </div>)}
          {/* Contacts List */}


        </aside>

        {/* CHAT AREA */}
        <section className="flex-1 min-w-0 h-full
          flex items-center justify-center bg-base-100">

          <div className="text-center px-4 max-w-md">

            <div className="w-16 h-16 mx-auto mb-5
              rounded-2xl bg-base-200 flex items-center
              justify-center">

              <MessageSquare
                size={30}
                className="text-base-content/60"
              />

            </div>

            <h1 className="text-2xl font-bold mb-3">
              Welcome to Chatty!
            </h1>

            <p className="text-sm text-base-content/50">
              Select a conversation from the sidebar
              to start chatting.
            </p>

          </div>

        </section>

      </div>
    </div>
  );
};

export default Homepage;
