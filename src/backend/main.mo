import Map "mo:core/Map";
import Text "mo:core/Text";
import List "mo:core/List";
import Iter "mo:core/Iter";
import Array "mo:core/Array";
import Order "mo:core/Order";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Nat "mo:core/Nat";
import MixinAuthorization "authorization/MixinAuthorization";
import Storage "blob-storage/Storage";
import AccessControl "authorization/access-control";
import MixinStorage "blob-storage/Mixin";

actor {
  include MixinStorage();

  // Initialize the access control state
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // Types
  public type Product = {
    id : Text;
    name : Text;
    slug : Text;
    description : Text;
    price : Nat;
    inventory : Nat;
    category : Text;
    image : ?Storage.ExternalBlob;
    externalImageUrl : ?Text;
  };

  public type CartItem = {
    productId : Text;
    quantity : Nat;
  };

  public type Cart = {
    items : [CartItem];
    total : Nat;
  };

  public type Order = {
    id : Text;
    items : [CartItem];
    total : Nat;
    customerName : Text;
    customerAddress : Text;
  };

  public type BlogPost = {
    id : Text;
    title : Text;
    slug : Text;
    excerpt : Text;
    body : Text;
    coverImage : ?Storage.ExternalBlob;
  };

  public type SiteSettings = {
    font : Text;
    logo : ?Storage.ExternalBlob;
    primaryColor : Text;
    secondaryColor : Text;
  };

  public type UserProfile = {
    name : Text;
    email : ?Text;
  };

  // Storage
  let productsMap = Map.empty<Text, Product>();
  let cartsMap = Map.empty<Principal, Cart>();
  let ordersMap = Map.empty<Text, Order>();
  let blogPostsMap = Map.empty<Text, BlogPost>();
  let userProfiles = Map.empty<Principal, UserProfile>();
  var siteSettings : ?SiteSettings = null;
  var orderCounter : Nat = 0;

  // Helper function to compare products
  func compareProducts(p1 : Product, p2 : Product) : Order.Order {
    Text.compare(p1.name, p2.name);
  };

  // User Profile Functions
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Products - Admin only for modifications
  public shared ({ caller }) func createProduct(product : Product) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can create products");
    };
    productsMap.add(product.id, product);
  };

  public shared ({ caller }) func updateProduct(product : Product) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update products");
    };
    productsMap.add(product.id, product);
  };

  public shared ({ caller }) func deleteProduct(productId : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can delete products");
    };
    productsMap.remove(productId);
  };

  // Public product queries - no auth required
  public query func getProduct(productId : Text) : async Product {
    switch (productsMap.get(productId)) {
      case (null) { Runtime.trap("Product does not exist") };
      case (?product) { product };
    };
  };

  public query func getAllProducts() : async [Product] {
    let products = productsMap.values().toArray();
    products.sort(compareProducts);
  };

  public query func getProductsByCategory(category : Text) : async [Product] {
    let filtered = productsMap.values().toArray().filter(
      func(product) { product.category == category }
    );
    filtered.sort(compareProducts);
  };

  // Cart - User-specific operations
  public shared ({ caller }) func addToCart(productId : Text, quantity : Nat) : async () {
    // Allow any caller (including guests) to add to cart
    let product = switch (productsMap.get(productId)) {
      case (null) { Runtime.trap("Product does not exist") };
      case (?product) { product };
    };

    if (quantity == 0) {
      Runtime.trap("Quantity must be greater than 0");
    };

    if (quantity > product.inventory) {
      Runtime.trap("Not enough inventory");
    };

    let cart = switch (cartsMap.get(caller)) {
      case (null) {
        {
          items = [];
          total = 0;
        };
      };
      case (?cart) { cart };
    };

    let items = cart.items;
    var found = false;
    let newItems = items.map(
      func(item) {
        if (item.productId == productId) {
          found := true;
          {
            productId = item.productId;
            quantity = item.quantity + quantity;
          };
        } else {
          item;
        };
      }
    );

    let finalItems = if (not found) {
      newItems.concat([{ productId; quantity }]);
    } else {
      newItems;
    };

    let newTotal = cart.total + (product.price * quantity);
    cartsMap.add(
      caller,
      {
        items = finalItems;
        total = newTotal;
      }
    );
  };

  public query ({ caller }) func getCart() : async Cart {
    // Allow any caller to view their own cart
    switch (cartsMap.get(caller)) {
      case (null) {
        {
          items = [];
          total = 0;
        };
      };
      case (?cart) { cart };
    };
  };

  public shared ({ caller }) func clearCart() : async () {
    // Allow any caller to clear their own cart
    cartsMap.remove(caller);
  };

  // Orders - User must own the cart
  public shared ({ caller }) func checkout(customerName : Text, customerAddress : Text) : async Text {
    // Verify caller has a cart
    let cart = switch (cartsMap.get(caller)) {
      case (null) { Runtime.trap("Cart is empty") };
      case (?cart) {
        if (cart.items.size() == 0) {
          Runtime.trap("Cart is empty");
        };
        cart;
      };
    };

    // Verify inventory and update stock
    for (item in cart.items.vals()) {
      let product = switch (productsMap.get(item.productId)) {
        case (null) { Runtime.trap("Product does not exist: " # item.productId) };
        case (?product) { product };
      };

      if (item.quantity > product.inventory) {
        Runtime.trap("Not enough inventory for product: " # product.name);
      };

      productsMap.add(
        product.id,
        {
          id = product.id;
          name = product.name;
          slug = product.slug;
          description = product.description;
          price = product.price;
          inventory = product.inventory - item.quantity;
          category = product.category;
          image = product.image;
          externalImageUrl = product.externalImageUrl;
        }
      );
    };

    // Create order
    orderCounter += 1;
    let orderId = "ORDER-" # orderCounter.toText();
    let order = {
      id = orderId;
      items = cart.items;
      total = cart.total;
      customerName;
      customerAddress;
    };
    ordersMap.add(orderId, order);

    // Clear cart after successful checkout
    cartsMap.remove(caller);

    orderId;
  };

  // Admin can view all orders
  public query ({ caller }) func getOrder(orderId : Text) : async ?Order {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view orders");
    };
    ordersMap.get(orderId);
  };

  public query ({ caller }) func getAllOrders() : async [Order] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view orders");
    };
    ordersMap.values().toArray();
  };

  // Blog Posts - Admin only for modifications
  public shared ({ caller }) func createBlogPost(post : BlogPost) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can create blog posts");
    };
    blogPostsMap.add(post.id, post);
  };

  public shared ({ caller }) func updateBlogPost(post : BlogPost) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update blog posts");
    };
    blogPostsMap.add(post.id, post);
  };

  public shared ({ caller }) func deleteBlogPost(postId : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can delete blog posts");
    };
    blogPostsMap.remove(postId);
  };

  // Public blog queries - no auth required
  public query func getBlogPost(postId : Text) : async BlogPost {
    switch (blogPostsMap.get(postId)) {
      case (null) { Runtime.trap("Blog post does not exist") };
      case (?post) { post };
    };
  };

  public query func getAllBlogPosts() : async [BlogPost] {
    blogPostsMap.values().toArray();
  };

  // Site Settings - Admin only for modifications
  public shared ({ caller }) func updateSiteSettings(settings : SiteSettings) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update site settings");
    };
    siteSettings := ?settings;
  };

  // Public site settings query - no auth required
  public query func getSiteSettings() : async ?SiteSettings {
    siteSettings;
  };

  // Seed Data - Admin only
  public shared ({ caller }) func seedData() : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can seed data");
    };

    let products = [
      {
        id = "hydraulic-toe-jack";
        name = "Hydraulic Toe Jack";
        slug = "hydraulic-toe-jack";
        description = "Heavy-duty hydraulic jack for lifting machinery and vehicles";
        price = 100;
        inventory = 10;
        category = "Automotive";
        image = null;
        externalImageUrl = ?"https://example.com/images/hydraulic-toe-jack.jpg";
      },
      {
        id = "slope-rotating-laser";
        name = "Slope Rotating Laser";
        slug = "slope-rotating-laser";
        description = "Precision laser level with rotating head for construction projects";
        price = 200;
        inventory = 5;
        category = "Accessories";
        image = null;
        externalImageUrl = ?"https://example.com/images/slope-rotating-laser.jpg";
      },
      {
        id = "electronic-heat-gun";
        name = "Electronic Heat Gun";
        slug = "electronic-heat-gun";
        description = "Variable temperature heat gun for shrink wrapping and paint removal";
        price = 50;
        inventory = 20;
        category = "Accessories";
        image = null;
        externalImageUrl = ?"https://example.com/images/electronic-heat-gun.jpg";
      },
      {
        id = "upholstery-staple-remover";
        name = "Upholstery Staple Remover";
        slug = "upholstery-staple-remover";
        description = "Ergonomic tool for removing staples from furniture and fabrics";
        price = 15;
        inventory = 30;
        category = "Hand Tools";
        image = null;
        externalImageUrl = ?"https://example.com/images/upholstery-staple-remover.jpg";
      },
      {
        id = "mini-hacksaw-master";
        name = "Mini Hacksaw Master";
        slug = "mini-hacksaw-master";
        description = "Compact hacksaw for cutting metal and plastic pipes";
        price = 25;
        inventory = 15;
        category = "Hand Tools";
        image = null;
        externalImageUrl = ?"https://example.com/images/mini-hacksaw-master.jpg";
      },
      {
        id = "heavy-combination-pliers";
        name = "Heavy Combination Pliers";
        slug = "heavy-combination-pliers";
        description = "Multi-purpose pliers with heavy-duty gripping and cutting functions";
        price = 30;
        inventory = 25;
        category = "Hand Tools";
        image = null;
        externalImageUrl = ?"https://example.com/images/heavy-combination-pliers.jpg";
      },
      {
        id = "trim-router-stacked";
        name = "Trim Router Stacked";
        slug = "trim-router-stacked";
        description = "Versatile trim router with multiple cutting heads";
        price = 80;
        inventory = 8;
        category = "Accessories";
        image = null;
        externalImageUrl = ?"https://example.com/images/trim-router-stacked.jpg";
      },
      {
        id = "6-way-screwdriver";
        name = "6 Way Screwdriver";
        slug = "6-way-screwdriver";
        description = "Interchangeable screwdriver with multiple head types";
        price = 12;
        inventory = 40;
        category = "Hand Tools";
        image = null;
        externalImageUrl = ?"https://example.com/images/6-way-screwdriver.jpg";
      },
      {
        id = "hydraulic-busbar-bender";
        name = "Hydraulic Busbar Bender";
        slug = "hydraulic-busbar-bender";
        description = "Specialized tool for bending electrical busbars";
        price = 180;
        inventory = 6;
        category = "Electrical";
        image = null;
        externalImageUrl = ?"https://example.com/images/hydraulic-busbar-bender.jpg";
      },
      {
        id = "6-pack-sequential-charger";
        name = "6 Pack Sequential Charger";
        slug = "6-pack-sequential-charger";
        description = "Battery charger for multiple devices with sequential charging";
        price = 60;
        inventory = 12;
        category = "Accessories";
        image = null;
        externalImageUrl = ?"https://example.com/images/6-pack-sequential-charger.jpg";
      },
      {
        id = "cordless-hammer-drill";
        name = "Cordless Hammer Drill";
        slug = "cordless-hammer-drill";
        description = "Powerful hammer drill with cordless convenience";
        price = 150;
        inventory = 7;
        category = "Hand Tools";
        image = null;
        externalImageUrl = ?"https://example.com/images/cordless-hammer-drill.jpg";
      },
      {
        id = "loader-safety-helmet";
        name = "Loader Safety Helmet";
        slug = "loader-safety-helmet";
        description = "Protective helmet designed for heavy machinery operators";
        price = 35;
        inventory = 18;
        category = "Accessories";
        image = null;
        externalImageUrl = ?"https://example.com/images/loader-safety-helmet.jpg";
      },
      {
        id = "roller-fork-wrench";
        name = "Roller Fork Wrench";
        slug = "roller-fork-wrench";
        description = "Specialty wrench for industrial roller and fork applications";
        price = 45;
        inventory = 10;
        category = "Automotive";
        image = null;
        externalImageUrl = ?"https://example.com/images/roller-fork-wrench.jpg";
      },
      {
        id = "long-nose-pliers";
        name = "Long Nose Pliers";
        slug = "long-nose-pliers";
        description = "Precision pliers with long, narrow jaws for detailed work";
        price = 22;
        inventory = 22;
        category = "Hand Tools";
        image = null;
        externalImageUrl = ?"https://example.com/images/long-nose-pliers.jpg";
      },
      {
        id = "ear-clamp-plier";
        name = "Ear Clamp Plier";
        slug = "ear-clamp-plier";
        description = "Tool for installing and removing ear clamps in automotive applications";
        price = 28;
        inventory = 14;
        category = "Automotive";
        image = null;
        externalImageUrl = ?"https://example.com/images/ear-clamp-plier.jpg";
      },
    ];

    for (product in products.vals()) {
      productsMap.add(product.id, product);
    };

    let demoBlogPost = {
      id = "why-choose-lube-tec";
      title = "Why Choose Lube-Tec";
      slug = "why-choose-lube-tec";
      excerpt = "Discover the benefits of using Lube-Tec products for your automotive needs.";
      body = "# The Advantages of Lube-Tec\n\nLube-Tec offers high-quality lubricants designed to improve vehicle performance and longevity.";
      coverImage = null;
    };

    blogPostsMap.add(demoBlogPost.id, demoBlogPost);

    let demoSettings = {
      font = "Arial";
      logo = null;
      primaryColor = "#0070f3";
      secondaryColor = "#ff6600";
    };

    siteSettings := ?demoSettings;
  };
};
