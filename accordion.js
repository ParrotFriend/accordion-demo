 <script>
      const headers = document.querySelectorAll(".accordion-header");
      const items = document.querySelectorAll(".accordion-item");
      const toggleAllBtn = document.querySelector(".accordion-toggle-all");

      let allExpanded = false; 

      headers.forEach((header) => {
        header.addEventListener("click", () => {
          const item = header.parentElement;

          if (item.classList.contains("active")) {
            
            item.classList.remove("active");
            item.querySelector(".accordion-content").style.maxHeight = 0;
          } else {
            
            items.forEach((i) => {
              i.classList.remove("active");
              i.querySelector(".accordion-content").style.maxHeight = 0;
            });

            
            item.classList.add("active");
            const content = item.querySelector(".accordion-content");
            content.style.maxHeight = content.scrollHeight + "px";
          }
        });
      });

      
      toggleAllBtn.addEventListener("click", () => {
        if (!allExpanded) {
          items.forEach((item) => {
            item.classList.add("active");
            const content = item.querySelector(".accordion-content");
            content.style.maxHeight = content.scrollHeight + "px";
          });
          toggleAllBtn.textContent = "Collapse All";
          allExpanded = true;
        } else {
          items.forEach((item) => {
            item.classList.remove("active");
            item.querySelector(".accordion-content").style.maxHeight = 0;
          });
          toggleAllBtn.textContent = "Expand All";
          allExpanded = false;
        }
      });
    </script>
