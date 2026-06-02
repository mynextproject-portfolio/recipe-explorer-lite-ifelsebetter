// Dynamic form fields for ingredients and instructions

var MAX_INGREDIENTS = 20;
var MAX_INSTRUCTIONS = 30;

document.addEventListener('DOMContentLoaded', function() {
    // Ingredients functionality
    var ingredientsContainer = document.getElementById('ingredients-container');
    var addIngredientBtn = document.getElementById('add-ingredient');
    
    if (addIngredientBtn) {
        addIngredientBtn.addEventListener('click', function() {
            addIngredient();
        });
    }
    
    if (ingredientsContainer) {
        ingredientsContainer.addEventListener('click', function(e) {
            if (e.target.classList.contains('remove-ingredient')) {
                removeIngredient(e.target);
            }
        });
    }
    
    // Instructions functionality  
    var instructionsContainer = document.getElementById('instructions-container');
    var addInstructionBtn = document.getElementById('add-instruction');
    
    if (addInstructionBtn) {
        addInstructionBtn.addEventListener('click', function() {
            addInstruction();
        });
    }
    
    if (instructionsContainer) {
        instructionsContainer.addEventListener('click', function(e) {
            if (e.target.classList.contains('remove-instruction')) {
                removeInstruction(e.target);
            } else if (e.target.classList.contains('move-up')) {
                moveInstructionUp(e.target);
            } else if (e.target.classList.contains('move-down')) {
                moveInstructionDown(e.target);
            } else if (e.target.classList.contains('insert-step')) {
                insertStepBelow(e.target);
            }
        });
    }
    
    updateInstructionNumbers();
});

function addIngredient() {
    var container = document.getElementById('ingredients-container');
    
    var currentCount = container.children.length;
    if (currentCount >= MAX_INGREDIENTS) {
        // TODO(security): Replace with framework-native modal instead of alert()
        return;
    }
    
    var ingredientDiv = document.createElement('div');
    ingredientDiv.className = 'ingredient-item mb-2';
    
    var inputGroup = document.createElement('div');
    inputGroup.className = 'input-group';
    
    var input = document.createElement('input');
    input.type = 'text';
    input.className = 'form-control ingredient-input';
    input.placeholder = 'Enter ingredient...';
    input.required = true;
    
    var removeBtn = document.createElement('button');
    removeBtn.type = 'button';
    removeBtn.className = 'btn btn-outline-danger remove-ingredient';
    removeBtn.textContent = 'Remove';
    
    inputGroup.appendChild(input);
    inputGroup.appendChild(removeBtn);
    ingredientDiv.appendChild(inputGroup);
    container.appendChild(ingredientDiv);
}

function removeIngredient(button) {
    var ingredientItem = button.closest('.ingredient-item');
    var container = document.getElementById('ingredients-container');
    
    if (container.children.length > 1) {
        ingredientItem.remove();
    }
}

function createInstructionItem(stepNumber) {
    var instructionDiv = document.createElement('div');
    instructionDiv.className = 'instruction-item mb-2';

    var inputGroup = document.createElement('div');
    inputGroup.className = 'input-group';

    var numberSpan = document.createElement('span');
    numberSpan.className = 'input-group-text step-number';
    numberSpan.textContent = stepNumber;

    var textarea = document.createElement('textarea');
    textarea.className = 'form-control instruction-input';
    textarea.rows = 2;
    textarea.placeholder = 'Enter instruction step...';
    textarea.required = true;

    var moveUpBtn = document.createElement('button');
    moveUpBtn.type = 'button';
    moveUpBtn.className = 'btn btn-outline-secondary move-up';
    moveUpBtn.setAttribute('title', 'Move up');
    moveUpBtn.textContent = '▲';

    var moveDownBtn = document.createElement('button');
    moveDownBtn.type = 'button';
    moveDownBtn.className = 'btn btn-outline-secondary move-down';
    moveDownBtn.setAttribute('title', 'Move down');
    moveDownBtn.textContent = '▼';

    var insertBtn = document.createElement('button');
    insertBtn.type = 'button';
    insertBtn.className = 'btn btn-outline-info insert-step';
    insertBtn.setAttribute('title', 'Insert step below');
    insertBtn.textContent = '＋';

    var removeBtn = document.createElement('button');
    removeBtn.type = 'button';
    removeBtn.className = 'btn btn-outline-danger remove-instruction';
    removeBtn.setAttribute('title', 'Remove step');
    removeBtn.textContent = '✕';

    inputGroup.appendChild(numberSpan);
    inputGroup.appendChild(textarea);
    inputGroup.appendChild(moveUpBtn);
    inputGroup.appendChild(moveDownBtn);
    inputGroup.appendChild(insertBtn);
    inputGroup.appendChild(removeBtn);
    instructionDiv.appendChild(inputGroup);

    return instructionDiv;
}

function addInstruction() {
    var container = document.getElementById('instructions-container');
    
    if (container.children.length >= MAX_INSTRUCTIONS) {
        return;
    }
    
    var nextNumber = container.children.length + 1;
    var instructionDiv = createInstructionItem(nextNumber);
    container.appendChild(instructionDiv);
    updateInstructionNumbers();
}

function removeInstruction(button) {
    var instructionItem = button.closest('.instruction-item');
    var container = document.getElementById('instructions-container');
    
    if (container.children.length > 1) {
        instructionItem.remove();
        updateInstructionNumbers();
    }
}

function moveInstructionUp(button) {
    var instructionItem = button.closest('.instruction-item');
    var container = document.getElementById('instructions-container');
    var previousItem = instructionItem.previousElementSibling;
    
    if (previousItem) {
        container.insertBefore(instructionItem, previousItem);
        updateInstructionNumbers();
    }
}

function moveInstructionDown(button) {
    var instructionItem = button.closest('.instruction-item');
    var container = document.getElementById('instructions-container');
    var nextItem = instructionItem.nextElementSibling;
    
    if (nextItem) {
        container.insertBefore(nextItem, instructionItem);
        updateInstructionNumbers();
    }
}

function insertStepBelow(button) {
    var instructionItem = button.closest('.instruction-item');
    var container = document.getElementById('instructions-container');
    
    if (container.children.length >= MAX_INSTRUCTIONS) {
        return;
    }
    
    var newItem = createInstructionItem(1);
    var nextSibling = instructionItem.nextElementSibling;
    
    if (nextSibling) {
        container.insertBefore(newItem, nextSibling);
    } else {
        container.appendChild(newItem);
    }
    
    updateInstructionNumbers();
    // Focus the new textarea
    newItem.querySelector('.instruction-input').focus();
}

function updateInstructionNumbers() {
    var container = document.getElementById('instructions-container');
    if (!container) return;
    
    var instructionItems = container.querySelectorAll('.instruction-item');
    instructionItems.forEach(function(item, index) {
        var numberSpan = item.querySelector('.step-number');
        if (numberSpan) {
            numberSpan.textContent = index + 1;
        }
    });
}
